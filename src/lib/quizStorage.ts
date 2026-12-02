import { QuizResultRecord } from "@/data/quizTypes";

const QUIZ_STORAGE_KEY = "atlas_belajar_quiz_scores_v1";

export function loadQuizScores(): Record<string, QuizResultRecord> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveQuizScore(
  quizId: string,
  score: number,
  correctCount: number,
  totalQuestions: number
): Record<string, QuizResultRecord> {
  const current = loadQuizScores();
  const prev = current[quizId];

  const updated: Record<string, QuizResultRecord> = {
    ...current,
    [quizId]: {
      bestScore: prev ? Math.max(prev.bestScore, score) : score,
      correctCount:
        prev && prev.bestScore > score ? prev.correctCount : correctCount,
      totalQuestions,
      lastAttempt: new Date().toISOString(),
    },
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Abaikan jika penyimpanan browser penuh/dibatasi
    }
  }

  return updated;
}
