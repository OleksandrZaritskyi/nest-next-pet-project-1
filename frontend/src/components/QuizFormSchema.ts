import { z } from 'zod';

const optionSchema = z.object({
  text: z.string().min(1, 'Option text is required'),
  isCorrect: z.boolean(),
});

const questionSchema = z
  .object({
    type: z.enum(['BOOLEAN', 'INPUT', 'CHECKBOX']),
    prompt: z.string().min(1, 'Prompt is required'),
    correctAnswer: z.string().optional(),
    correctAnswerText: z.string().optional(),
    options: z.array(optionSchema).optional(),
  })
  .superRefine((val, ctx) => {
    if (val.type === 'BOOLEAN') {
      if (!val.correctAnswer || val.correctAnswer.length === 0) {
        ctx.addIssue({
          code: 'custom',
          message: 'Select true or false',
          path: ['correctAnswer'],
        });
      }
    }
    if (val.type === 'INPUT') {
      if (!val.correctAnswerText || val.correctAnswerText.trim().length === 0) {
        ctx.addIssue({
          code: 'custom',
          message: 'Answer text is required',
          path: ['correctAnswerText'],
        });
      }
    }
    if (val.type === 'CHECKBOX') {
      if (!val.options || val.options.length < 2) {
        ctx.addIssue({
          code: 'custom',
          message: 'At least 2 options required',
          path: ['options'],
        });
      } else {
        // Validate each option text is filled
        val.options.forEach((opt, idx) => {
          if (!opt.text || opt.text.trim().length === 0) {
            ctx.addIssue({
              code: 'custom',
              message: 'Option text is required',
              path: ['options', idx, 'text'],
            });
          }
        });
        if (!val.options.some((o) => o.isCorrect)) {
          ctx.addIssue({
            code: 'custom',
            message: 'At least 1 option must be correct',
            path: ['options'],
          });
        }
      }
    }
  })
  .transform((val) => {
    // Clean up: strip fields that don't belong to the current type
    if (val.type === 'BOOLEAN') {
      return { ...val, correctAnswerText: undefined, options: undefined };
    }
    if (val.type === 'INPUT') {
      return { ...val, correctAnswer: undefined, options: undefined };
    }
    // CHECKBOX
    return { ...val, correctAnswer: undefined, correctAnswerText: undefined };
  });

export const createQuizSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  questions: z.array(questionSchema).min(1, 'At least 1 question is required'),
});

/** Raw form shape (before Zod transform) — use for useForm / register / control */
export type CreateQuizFormInput = z.input<typeof createQuizSchema>;

/** Cleaned shape (after Zod transform) — use for onSubmit data */
export type CreateQuizFormData = z.infer<typeof createQuizSchema>;
