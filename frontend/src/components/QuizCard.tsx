'use client';

import Link from 'next/link';
import type { QuizListItem } from '@/types/quiz';

interface Props {
  quiz: QuizListItem;
  onDelete: (id: string) => void;
  deleting: boolean;
}

export default function QuizCard({ quiz, onDelete, deleting }: Props) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <Link
            href={`/quizzes/${quiz.id}`}
            className="text-lg font-semibold text-blue-600 hover:text-blue-800 hover:underline block truncate"
          >
            {quiz.title}
          </Link>
          <p className="text-sm text-gray-500 mt-1">
            {quiz.questionCount} question{quiz.questionCount !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => onDelete(quiz.id)}
          disabled={deleting}
          className="ml-3 text-red-500 hover:text-red-700 disabled:opacity-50 text-sm font-medium shrink-0"
          title="Delete quiz"
        >
          {deleting ? '...' : 'Delete'}
        </button>
      </div>
    </div>
  );
}
