'use client';

import { UseFormRegister, FieldErrors } from 'react-hook-form';
import type { CreateQuizFormInput } from './QuizFormSchema';

interface Props {
  index: number;
  register: UseFormRegister<CreateQuizFormInput>;
  errors: FieldErrors<CreateQuizFormInput>;
}

export default function BooleanFields({ index, register, errors }: Props) {
  const fieldError = errors.questions?.[index]?.correctAnswer;
  return (
    <fieldset className="mt-2">
      <legend className="text-sm font-medium text-gray-700 mb-1">
        Correct Answer
      </legend>
      <div className="flex gap-4">
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input
            type="radio"
            value="true"
            {...register(`questions.${index}.correctAnswer`)}
            className="accent-blue-600"
          />
          <span className="text-sm">True</span>
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input
            type="radio"
            value="false"
            {...register(`questions.${index}.correctAnswer`)}
            className="accent-blue-600"
          />
          <span className="text-sm">False</span>
        </label>
      </div>
      {fieldError && (
        <p className="text-red-500 text-xs mt-1">{fieldError.message}</p>
      )}
    </fieldset>
  );
}
