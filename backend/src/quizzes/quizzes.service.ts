import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuizDto, QuestionTypeEnum } from './dto';

@Injectable()
export class QuizzesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateQuizDto) {
    // Additional business validations beyond class-validator
    for (let i = 0; i < dto.questions.length; i++) {
      const q = dto.questions[i];
      if (q.type === QuestionTypeEnum.BOOLEAN && q.correctAnswer === undefined) {
        throw new BadRequestException(
          `Question ${i + 1}: BOOLEAN type requires correctAnswer`,
        );
      }
      if (
        q.type === QuestionTypeEnum.INPUT &&
        (!q.correctAnswerText || q.correctAnswerText.trim() === '')
      ) {
        throw new BadRequestException(
          `Question ${i + 1}: INPUT type requires non-empty correctAnswerText`,
        );
      }
      if (q.type === QuestionTypeEnum.CHECKBOX) {
        if (!q.options || q.options.length < 2) {
          throw new BadRequestException(
            `Question ${i + 1}: CHECKBOX type requires at least 2 options`,
          );
        }
        const hasCorrect = q.options.some((o) => o.isCorrect);
        if (!hasCorrect) {
          throw new BadRequestException(
            `Question ${i + 1}: CHECKBOX type requires at least 1 correct option`,
          );
        }
      }
    }

    const quiz = await this.prisma.quiz.create({
      data: {
        title: dto.title.trim(),
        questions: {
          create: dto.questions.map((q, index) => ({
            type: q.type,
            prompt: q.prompt,
            order: index + 1,
            correctAnswer:
              q.type === QuestionTypeEnum.BOOLEAN ? q.correctAnswer : null,
            correctAnswerText:
              q.type === QuestionTypeEnum.INPUT ? q.correctAnswerText : null,
            ...(q.type === QuestionTypeEnum.CHECKBOX && q.options
              ? {
                  options: {
                    create: q.options.map((o) => ({
                      text: o.text,
                      isCorrect: o.isCorrect,
                    })),
                  },
                }
              : {}),
          })),
        },
      },
      include: {
        questions: {
          orderBy: { order: 'asc' },
          include: { options: true },
        },
      },
    });

    return quiz;
  }

  async findAll() {
    const quizzes = await this.prisma.quiz.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        _count: {
          select: { questions: true },
        },
      },
    });

    return quizzes.map((q) => ({
      id: q.id,
      title: q.title,
      questionCount: q._count.questions,
    }));
  }

  async findOne(id: string) {
    const quiz = await this.prisma.quiz.findUnique({
      where: { id },
      include: {
        questions: {
          orderBy: { order: 'asc' },
          include: { options: true },
        },
      },
    });

    if (!quiz) {
      throw new NotFoundException(`Quiz with id "${id}" not found`);
    }

    return quiz;
  }

  async remove(id: string) {
    // Check existence first
    const quiz = await this.prisma.quiz.findUnique({ where: { id } });
    if (!quiz) {
      throw new NotFoundException(`Quiz with id "${id}" not found`);
    }

    await this.prisma.quiz.delete({ where: { id } });
    return { deleted: true };
  }
}
