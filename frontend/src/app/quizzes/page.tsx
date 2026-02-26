'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { api } from '@/services/api';
import QuizCard from '@/components/QuizCard';
import type { QuizListItem } from '@/types/quiz';

export default function QuizzesPage() {
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchQuizzes = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getQuizzes();
      setQuizzes(data);
      setError(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load quizzes');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuizzes();
  }, [fetchQuizzes]);

  const handleDelete = async (id: string) => {
    const prev = [...quizzes];
    // Optimistic removal
    setQuizzes((q) => q.filter((quiz) => quiz.id !== id));
    setDeletingId(id);
    try {
      await api.deleteQuiz(id);
    } catch {
      // Rollback
      setQuizzes(prev);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="py-10 text-center text-gray-500">Loading quizzes...</div>
    );
  }

  if (error) {
    return (
      <div className="py-10">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Quizzes</h1>
        <Link
          href="/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium"
        >
          + Create Quiz
        </Link>
      </div>

      {quizzes.length === 0 ? (
        <p className="text-gray-500 text-center py-10">
          No quizzes yet.{' '}
          <Link href="/create" className="text-blue-600 hover:underline">
            Create one!
          </Link>
        </p>
      ) : (
        <div className="space-y-3">
          {quizzes.map((quiz) => (
            <QuizCard
              key={quiz.id}
              quiz={quiz}
              onDelete={handleDelete}
              deleting={deletingId === quiz.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
