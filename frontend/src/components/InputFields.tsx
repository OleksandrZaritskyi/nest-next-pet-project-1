'use client';

import { UseFormRegister, FieldErrors } from 'react-hook-form';
import type { CreateQuizFormInput } from './QuizFormSchema';

interface Props {
  index: number;
  register: UseFormRegister<CreateQuizFormInput>;
  errors: FieldErrors<CreateQuizFormInput>;
}

export default function InputFields({ index, register, errors }: Props) {
  const fieldError = errors.questions?.[index]?.correctAnswerText;
  return (
    <div className="mt-2">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Correct Answer Text
      </label>
      <input
        {...register(`questions.${index}.correctAnswerText`)}
        className={`w-full border rounded-md px-3 py-2 text-sm ${
          fieldError ? 'border-red-500' : 'border-gray-300'
        }`}
        placeholder="Enter the correct answer"
      />
      {fieldError && (
        <p className="text-red-500 text-xs mt-1">{fieldError.message}</p>
      )}
    </div>
  );
}
