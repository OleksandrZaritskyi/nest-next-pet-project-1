import {
  Quiz,
  QuizListItem,
  CreateQuizPayload,
} from '@/types/quiz';

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(
      body.message || `Request failed with status ${res.status}`,
    );
  }

  // Handle 204 No Content
  if (res.status === 204) {
    return undefined as T;
  }

  return res.json();
}

export const api = {
  createQuiz(payload: CreateQuizPayload): Promise<Quiz> {
    return request<Quiz>('/quizzes', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getQuizzes(): Promise<QuizListItem[]> {
    return request<QuizListItem[]>('/quizzes');
  },

  getQuiz(id: string): Promise<Quiz> {
    return request<Quiz>(`/quizzes/${id}`);
  },

  deleteQuiz(id: string): Promise<void> {
    return request<void>(`/quizzes/${id}`, {
      method: 'DELETE',
    });
  },
};
