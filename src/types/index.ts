export interface Subject {
  id: string;
  name: string;
}

export interface Level {
  id: string;
  name: string;
}

export interface Exam {
  id: string;
  subject_id: string;
  level_id: string;
  year: number;
  title: string;
}

export type QuestionType = 'multiple_choice' | 'multiple_select' | 'numeric';

export interface Question {
  id: string;
  exam_id: string;
  type: QuestionType;
  text: string;
  options?: string[];
  correct: string | string[] | number;
  tolerance?: number;
  points: number;
  order: number;
  image?: string; // URL or path to image
  explanation?: string; // Pre-stored explanation for incorrect answers
}

export interface UserAnswer {
  questionId: string;
  answer: string | string[] | number;
  isCorrect?: boolean;
  explanation?: string;
}

export interface ExplanationResponse {
  status: 'correct' | 'incorrect';
  correctAnswer: string | string[] | number;
  explanation?: string;
}

export interface FollowUpQuestionRequest {
  originalQuestion: string;
  originalExplanation: string;
  followUpQuestion: string;
  correctAnswer: string | string[] | number;
  userAnswer: string | string[] | number;
}

export interface FollowUpQuestionResponse {
  answer: string;
}
