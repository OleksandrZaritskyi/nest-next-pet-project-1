'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  createQuizSchema,
  CreateQuizFormInput,
} from '@/components/QuizFormSchema';
import QuestionEditor from '@/components/QuestionEditor';
import { api } from '@/services/api';
import type { CreateQuizPayload } from '@/types/quiz';

const DEFAULT_QUESTION = {
  type: 'BOOLEAN' as const,
  prompt: '',
  correctAnswer: '',
  correctAnswerText: '',
};

export default function CreatePage() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateQuizFormInput>({
    resolver: zodResolver(createQuizSchema),
    defaultValues: {
      title: '',
      questions: [{ ...DEFAULT_QUESTION }],
    },
  });

  const { fields, append, remove, swap } = useFieldArray({
    control,
    name: 'questions',
  });

  const onSubmit = async (data: CreateQuizFormInput) => {
    setSubmitError(null);
    setSubmitting(true);
    try {
      const payload: CreateQuizPayload = {
        title: data.title.trim(),
        questions: data.questions.map((q) => {
          if (q.type === 'BOOLEAN') {
            return {
              type: 'BOOLEAN' as const,
              prompt: q.prompt,
              correctAnswer: q.correctAnswer === 'true',
            };
          }
          if (q.type === 'INPUT') {
            return {
              type: 'INPUT' as const,
              prompt: q.prompt,
              correctAnswerText: q.correctAnswerText,
            };
          }
          // CHECKBOX
          return {
            type: 'CHECKBOX' as const,
            prompt: q.prompt,
            options: (q.options ?? []).map((o) => ({
              text: o.text,
              isCorrect: o.isCorrect,
            })),
          };
        }),
      };
      await api.createQuiz(payload);
      router.push('/quizzes');
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error ? err.message : 'Something went wrong',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create Quiz</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Quiz Title
          </label>
          <input
            {...register('title')}
            className={`w-full border rounded-md px-3 py-2 ${
              errors.title ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter quiz title"
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">
              {errors.title.message}
            </p>
          )}
        </div>

        {/* Questions */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Questions</h2>
          {errors.questions?.message && (
            <p className="text-red-500 text-sm">
              {errors.questions.message}
            </p>
          )}

          {fields.map((field, index) => (
            <QuestionEditor
              key={field.id}
              index={index}
              register={register}
              watch={watch}
              setValue={setValue}
              control={control}
              errors={errors}
              onRemove={() => remove(index)}
              onMoveUp={() => swap(index, index - 1)}
              onMoveDown={() => swap(index, index + 1)}
              isFirst={index === 0}
              isLast={index === fields.length - 1}
              totalQuestions={fields.length}
            />
          ))}

          <button
            type="button"
            onClick={() => append({ ...DEFAULT_QUESTION })}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            + Add Question
          </button>
        </div>

        {submitError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium"
        >
          {submitting ? 'Creating...' : 'Create Quiz'}
        </button>
      </form>
    </div>
  );
}
