import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { QuizzesService } from './quizzes.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuizDto, QuestionTypeEnum } from './dto';

describe('QuizzesService', () => {
  let service: QuizzesService;
  let prisma: {
    quiz: {
      create: jest.Mock;
      findMany: jest.Mock;
      findUnique: jest.Mock;
      delete: jest.Mock;
    };
  };

  beforeEach(async () => {
    prisma = {
      quiz: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        QuizzesService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<QuizzesService>(QuizzesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should reject BOOLEAN question without correctAnswer', async () => {
      const dto: CreateQuizDto = {
        title: 'Test',
        questions: [
          {
            type: QuestionTypeEnum.BOOLEAN,
            prompt: 'Is sky blue?',
            correctAnswer: undefined,
          },
        ],
      };

      await expect(service.create(dto)).rejects.toThrow(BadRequestException);
    });

    it('should reject INPUT question with empty correctAnswerText', async () => {
      const dto: CreateQuizDto = {
        title: 'Test',
        questions: [
          {
            type: QuestionTypeEnum.INPUT,
            prompt: 'What color?',
            correctAnswerText: '',
          },
        ],
      };

      await expect(service.create(dto)).rejects.toThrow(BadRequestException);
    });

    it('should reject CHECKBOX with less than 2 options', async () => {
      const dto: CreateQuizDto = {
        title: 'Test',
        questions: [
          {
            type: QuestionTypeEnum.CHECKBOX,
            prompt: 'Pick?',
            options: [{ text: 'Only one', isCorrect: true }],
          },
        ],
      };

      await expect(service.create(dto)).rejects.toThrow(BadRequestException);
    });

    it('should reject CHECKBOX with no correct option', async () => {
      const dto: CreateQuizDto = {
        title: 'Test',
        questions: [
          {
            type: QuestionTypeEnum.CHECKBOX,
            prompt: 'Pick?',
            options: [
              { text: 'A', isCorrect: false },
              { text: 'B', isCorrect: false },
            ],
          },
        ],
      };

      await expect(service.create(dto)).rejects.toThrow(BadRequestException);
    });

    it('should call prisma.quiz.create for valid BOOLEAN question', async () => {
      const dto: CreateQuizDto = {
        title: 'Test Quiz',
        questions: [
          {
            type: QuestionTypeEnum.BOOLEAN,
            prompt: 'Is sky blue?',
            correctAnswer: true,
          },
        ],
      };

      const mockResult = { id: 'uuid-1', title: 'Test Quiz', questions: [] };
      prisma.quiz.create.mockResolvedValue(mockResult);

      const result = await service.create(dto);
      expect(result).toEqual(mockResult);
      expect(prisma.quiz.create).toHaveBeenCalledTimes(1);
    });
  });

  describe('findAll', () => {
    it('should return mapped list with questionCount', async () => {
      prisma.quiz.findMany.mockResolvedValue([
        { id: '1', title: 'Quiz 1', _count: { questions: 3 } },
        { id: '2', title: 'Quiz 2', _count: { questions: 0 } },
      ]);

      const result = await service.findAll();
      expect(result).toEqual([
        { id: '1', title: 'Quiz 1', questionCount: 3 },
        { id: '2', title: 'Quiz 2', questionCount: 0 },
      ]);
    });
  });
});
