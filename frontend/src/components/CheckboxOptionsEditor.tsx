'use client';

import {
  UseFormRegister,
  UseFieldArrayReturn,
  FieldErrors,
} from 'react-hook-form';
import type { CreateQuizFormInput } from './QuizFormSchema';

interface Props {
  questionIndex: number;
  register: UseFormRegister<CreateQuizFormInput>;
  errors: FieldErrors<CreateQuizFormInput>;
  optionsFieldArray: UseFieldArrayReturn<
    CreateQuizFormInput,
    `questions.${number}.options`
  >;
}

export default function CheckboxOptionsEditor({
  questionIndex,
  register,
  errors,
  optionsFieldArray,
}: Props) {
  const { fields, append, remove } = optionsFieldArray;
  const optionsErrors = errors.questions?.[questionIndex]?.options;

  return (
    <div className="mt-2 space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Options (min 2, at least 1 correct)
      </label>

      {typeof optionsErrors?.message === 'string' && (
        <p className="text-red-500 text-xs">{optionsErrors.message}</p>
      )}
      {typeof optionsErrors?.root?.message === 'string' && (
        <p className="text-red-500 text-xs">{optionsErrors.root.message}</p>
      )}

      {fields.map((field, optIdx) => {
        const optError = optionsErrors?.[optIdx];
        return (
          <div key={field.id} className="flex items-center gap-2">
            <input
              {...register(
                `questions.${questionIndex}.options.${optIdx}.text`,
              )}
              className={`flex-1 border rounded-md px-3 py-1.5 text-sm ${
                optError?.text ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={`Option ${optIdx + 1}`}
            />
            <label className="flex items-center gap-1 text-sm cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                {...register(
                  `questions.${questionIndex}.options.${optIdx}.isCorrect`,
                )}
                className="accent-blue-600"
              />
              Correct
            </label>
            {fields.length > 2 && (
              <button
                type="button"
                onClick={() => remove(optIdx)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                ✕
              </button>
            )}
          </div>
        );
      })}

      <button
        type="button"
        onClick={() => append({ text: '', isCorrect: false })}
        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
      >
        + Add Option
      </button>
    </div>
  );
}
