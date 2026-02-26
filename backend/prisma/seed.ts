import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

async function main() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
  const prisma = new PrismaClient({ adapter });

  const quizzes = [
    {
      title: 'General Knowledge',
      questions: [
        {
          type: 'BOOLEAN' as const,
          prompt: 'The Great Wall of China is visible from space.',
          order: 1,
          correctAnswer: false,
        },
        {
          type: 'INPUT' as const,
          prompt: 'What is the chemical symbol for water?',
          order: 2,
          correctAnswerText: 'H2O',
        },
        {
          type: 'CHECKBOX' as const,
          prompt: 'Which of these are planets in our solar system?',
          order: 3,
          options: [
            { text: 'Mars', isCorrect: true },
            { text: 'Pluto', isCorrect: false },
            { text: 'Venus', isCorrect: true },
            { text: 'Sun', isCorrect: false },
          ],
        },
      ],
    },
    {
      title: 'Geography Quiz',
      questions: [
        {
          type: 'INPUT' as const,
          prompt: 'What is the capital of France?',
          order: 1,
          correctAnswerText: 'Paris',
        },
        {
          type: 'BOOLEAN' as const,
          prompt: 'Australia is both a country and a continent.',
          order: 2,
          correctAnswer: true,
        },
        {
          type: 'CHECKBOX' as const,
          prompt: 'Which countries are in Europe?',
          order: 3,
          options: [
            { text: 'Germany', isCorrect: true },
            { text: 'Brazil', isCorrect: false },
            { text: 'Italy', isCorrect: true },
            { text: 'Japan', isCorrect: false },
          ],
        },
      ],
    },
    {
      title: 'Science Basics',
      questions: [
        {
          type: 'BOOLEAN' as const,
          prompt: 'Light travels faster than sound.',
          order: 1,
          correctAnswer: true,
        },
        {
          type: 'INPUT' as const,
          prompt: 'What gas do plants absorb from the atmosphere?',
          order: 2,
          correctAnswerText: 'Carbon dioxide',
        },
        {
          type: 'CHECKBOX' as const,
          prompt: 'Which are states of matter?',
          order: 3,
          options: [
            { text: 'Solid', isCorrect: true },
            { text: 'Liquid', isCorrect: true },
            { text: 'Energy', isCorrect: false },
            { text: 'Gas', isCorrect: true },
          ],
        },
        {
          type: 'BOOLEAN' as const,
          prompt: 'Electrons are larger than atoms.',
          order: 4,
          correctAnswer: false,
        },
      ],
    },
    {
      title: 'Math Trivia',
      questions: [
        {
          type: 'INPUT' as const,
          prompt: 'What is the value of Pi rounded to two decimal places?',
          order: 1,
          correctAnswerText: '3.14',
        },
        {
          type: 'BOOLEAN' as const,
          prompt: 'A triangle has four sides.',
          order: 2,
          correctAnswer: false,
        },
        {
          type: 'CHECKBOX' as const,
          prompt: 'Which are prime numbers?',
          order: 3,
          options: [
            { text: '2', isCorrect: true },
            { text: '4', isCorrect: false },
            { text: '7', isCorrect: true },
            { text: '9', isCorrect: false },
          ],
        },
      ],
    },
    {
      title: 'History 101',
      questions: [
        {
          type: 'INPUT' as const,
          prompt: 'In what year did World War II end?',
          order: 1,
          correctAnswerText: '1945',
        },
        {
          type: 'BOOLEAN' as const,
          prompt: 'The Roman Empire fell in the 5th century AD.',
          order: 2,
          correctAnswer: true,
        },
        {
          type: 'CHECKBOX' as const,
          prompt: 'Which were ancient civilizations?',
          order: 3,
          options: [
            { text: 'Mesopotamia', isCorrect: true },
            { text: 'Atlantis', isCorrect: false },
            { text: 'Egypt', isCorrect: true },
            { text: 'Wakanda', isCorrect: false },
          ],
        },
      ],
    },
  ];

  for (const q of quizzes) {
    await prisma.quiz.create({
      data: {
        title: q.title,
        questions: {
          create: q.questions.map((question) => ({
            type: question.type,
            prompt: question.prompt,
            order: question.order,
            correctAnswer: 'correctAnswer' in question ? question.correctAnswer : null,
            correctAnswerText: 'correctAnswerText' in question ? question.correctAnswerText : null,
            ...('options' in question
              ? { options: { create: question.options } }
              : {}),
          })),
        },
      },
    });
    console.log(`  ✓ Created: ${q.title}`);
  }

  await prisma.$disconnect();
  console.log('\nSeed complete — 5 quizzes created.');
}

main().catch((e) => {
  console.error('Seed failed:', e);
  process.exit(1);
});
