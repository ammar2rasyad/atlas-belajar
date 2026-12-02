export type QuizCategory = "per-materi" | "tes-besar";
export type QuizSubject = "sosiologi" | "geografi" | "gabungan";
export type QuestionType = "konsep" | "studi-kasus" | "argumen";

export interface QuizQuestion {
  id: string;
  questionType: QuestionType;
  topicTag?: string;
  caseContext?: string; // Opsional: kotak wacana untuk soal studi kasus / argumen
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizPackage {
  id: string;
  title: string;
  subtitle: string;
  category: QuizCategory;
  subject: QuizSubject;
  topicSlug?: string; // Terhubung ke slug materi di Atlas
  durationMinutes: number;
  questions: QuizQuestion[];
}

export interface QuizResultRecord {
  bestScore: number; // Skala 0 - 100
  correctCount: number;
  totalQuestions: number;
  lastAttempt: string;
}
