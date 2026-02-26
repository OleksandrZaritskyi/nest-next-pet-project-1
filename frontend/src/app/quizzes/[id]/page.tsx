'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/services/api';
import type { Quiz } from '@/types/quiz';

export default function QuizDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const data = await api.getQuiz(id);
        setQuiz(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load quiz');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <div className="py-10 text-center text-gray-500">Loading quiz...</div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="py-10">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error || 'Quiz not found'}
        </div>
        <Link href="/quizzes" className="text-blue-600 hover:underline mt-4 inline-block">
          &larr; Back to Quizzes
        </Link>
      </div>
    );
  }

  return (
    <div className="py-6 max-w-3xl mx-auto">
      <Link
        href="/quizzes"
        className="text-blue-600 hover:underline text-sm mb-4 inline-block"
      >
        &larr; Back to Quizzes
      </Link>

      <h1 className="text-3xl font-bold mb-1">{quiz.title}</h1>
      <p className="text-sm text-gray-500 mb-6">
        Created {new Date(quiz.createdAt).toLocaleDateString()}
      </p>

      <div className="space-y-4">
        {quiz.questions.map((q, idx) => (
          <div
            key={q.id}
            className="border border-gray-200 rounded-lg p-4 bg-white"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                {q.type}
              </span>
              <span className="text-sm text-gray-400">#{idx + 1}</span>
            </div>
            <p className="font-medium mb-2">{q.prompt}</p>

            {q.type === 'BOOLEAN' && (
              <p className="text-sm text-gray-700">
                Correct Answer:{' '}
                <span className="font-semibold">
                  {q.correctAnswer ? 'True' : 'False'}
                </span>
              </p>
            )}

            {q.type === 'INPUT' && (
              <p className="text-sm text-gray-700">
                Correct Answer:{' '}
                <span className="font-semibold">{q.correctAnswerText}</span>
              </p>
            )}

            {q.type === 'CHECKBOX' && (
              <div className="mt-1">
                <p className="text-sm text-gray-600 mb-1">Options:</p>
                <ul className="space-y-1">
                  {q.options.map((opt) => (
                    <li key={opt.id} className="flex items-center gap-2 text-sm">
                      <span
                        className={`inline-flex items-center justify-center w-5 h-5 rounded text-xs font-bold ${
                          opt.isCorrect
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {opt.isCorrect ? '✓' : '✕'}
                      </span>
                      <span className={opt.isCorrect ? 'font-medium' : ''}>
                        {opt.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
