'use client';

import {
  UseFormRegister,
  UseFormWatch,
  UseFormSetValue,
  Control,
  FieldErrors,
  useFieldArray,
} from 'react-hook-form';
import type { CreateQuizFormInput } from './QuizFormSchema';
import BooleanFields from './BooleanFields';
import InputFields from './InputFields';
import CheckboxOptionsEditor from './CheckboxOptionsEditor';

interface Props {
  index: number;
  register: UseFormRegister<CreateQuizFormInput>;
  watch: UseFormWatch<CreateQuizFormInput>;
  setValue: UseFormSetValue<CreateQuizFormInput>;
  control: Control<CreateQuizFormInput>;
  errors: FieldErrors<CreateQuizFormInput>;
  onRemove: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
  totalQuestions: number;
}

export default function QuestionEditor({
  index,
  register,
  watch,
  setValue,
  control,
  errors,
  onRemove,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
  totalQuestions,
}: Props) {
  const type = watch(`questions.${index}.type`);
  const qErrors = errors.questions?.[index];

  const optionsFieldArray = useFieldArray({
    control,
    name: `questions.${index}.options` as const,
  });

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold text-gray-600">
          Question {index + 1}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onMoveUp}
            disabled={isFirst}
            className="px-2 py-0.5 text-sm border rounded disabled:opacity-30 hover:bg-gray-50"
            title="Move up"
          >
            ↑
          </button>
          <button
            type="button"
            onClick={onMoveDown}
            disabled={isLast}
            className="px-2 py-0.5 text-sm border rounded disabled:opacity-30 hover:bg-gray-50"
            title="Move down"
          >
            ↓
          </button>
          {totalQuestions > 1 && (
            <button
              type="button"
              onClick={onRemove}
              className="px-2 py-0.5 text-sm border border-red-300 text-red-600 rounded hover:bg-red-50"
            >
              Remove
            </button>
          )}
        </div>
      </div>

      {/* Type selector */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Type
        </label>
        <select
          {...register(`questions.${index}.type`, {
            onChange: (e) => {
              const newType = e.target.value;

              // Reset fields that don't belong to the new type
              if (newType !== 'BOOLEAN') {
                setValue(`questions.${index}.correctAnswer`, '');
              }
              if (newType !== 'INPUT') {
                setValue(`questions.${index}.correctAnswerText`, '');
              }
              if (newType !== 'CHECKBOX') {
                optionsFieldArray.replace([]);
              }

              // Add default options when switching to CHECKBOX
              if (newType === 'CHECKBOX' && (!watch(`questions.${index}.options`) || watch(`questions.${index}.options`)?.length === 0)) {
                optionsFieldArray.replace([
                  { text: '', isCorrect: false },
                  { text: '', isCorrect: false },
                ]);
              }
            },
          })}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
        >
          <option value="BOOLEAN">Boolean (True/False)</option>
          <option value="INPUT">Input (Text)</option>
          <option value="CHECKBOX">Checkbox (Multiple Choice)</option>
        </select>
      </div>

      {/* Prompt */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Prompt
        </label>
        <input
          {...register(`questions.${index}.prompt`)}
          className={`w-full border rounded-md px-3 py-2 text-sm ${
            qErrors?.prompt ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter the question prompt"
        />
        {qErrors?.prompt && (
          <p className="text-red-500 text-xs mt-1">
            {qErrors.prompt.message}
          </p>
        )}
      </div>

      {/* Type-specific fields */}
      {type === 'BOOLEAN' && (
        <BooleanFields index={index} register={register} errors={errors} />
      )}
      {type === 'INPUT' && (
        <InputFields index={index} register={register} errors={errors} />
      )}
      {type === 'CHECKBOX' && (
        <CheckboxOptionsEditor
          questionIndex={index}
          register={register}
          errors={errors}
          optionsFieldArray={optionsFieldArray}
        />
      )}

      {/* Show any general question-level error */}
      {qErrors?.root?.message && (
        <p className="text-red-500 text-xs mt-2">{qErrors.root.message}</p>
      )}
    </div>
  );
}
