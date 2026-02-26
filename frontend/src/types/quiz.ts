export type QuestionType = 'BOOLEAN' | 'INPUT' | 'CHECKBOX';

export interface Option {
  id: string;
  questionId: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  quizId: string;
  type: QuestionType;
  prompt: string;
  order: number;
  correctAnswer: boolean | null;
  correctAnswerText: string | null;
  options: Option[];
}

export interface Quiz {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  questions: Question[];
}

export interface QuizListItem {
  id: string;
  title: string;
  questionCount: number;
}

// --- Create DTOs ---

export interface CreateOptionPayload {
  text: string;
  isCorrect: boolean;
}

export interface CreateQuestionPayload {
  type: QuestionType;
  prompt: string;
  correctAnswer?: boolean;
  correctAnswerText?: string;
  options?: CreateOptionPayload[];
}

export interface CreateQuizPayload {
  title: string;
  questions: CreateQuestionPayload[];
}
