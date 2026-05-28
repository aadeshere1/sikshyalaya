import { Question, QuestionResult } from '@/data/types';

const HINT_PENALTY = 0.3;
const STREAK_THRESHOLD = 3;
const STREAK_BONUS_XP = 10;

export function calculatePoints(question: Question, correct: boolean, hintsUsed: number): number {
  if (!correct) return 0;
  const penalty = Math.min(hintsUsed * HINT_PENALTY, 0.9);
  return Math.round(question.points * (1 - penalty));
}

export function calculateStreakBonus(streak: number): number {
  if (streak > 0 && streak % STREAK_THRESHOLD === 0) {
    return STREAK_BONUS_XP;
  }
  return 0;
}

export function calculateStars(results: QuestionResult[], totalPossible: number): number {
  const earned = results.reduce((sum, r) => sum + r.pointsEarned, 0);
  const percentage = totalPossible > 0 ? earned / totalPossible : 0;
  if (percentage >= 0.9) return 3;
  if (percentage >= 0.7) return 2;
  if (percentage >= 0.5) return 1;
  return 0;
}

export function getTotalPossiblePoints(questions: Question[]): number {
  return questions.reduce((sum, q) => sum + q.points, 0);
}

export function getLevelFromXP(xp: number): number {
  return Math.floor(xp / 200) + 1;
}

export function getXPForNextLevel(xp: number): { current: number; needed: number } {
  const level = getLevelFromXP(xp);
  const needed = level * 200;
  const current = xp - (level - 1) * 200;
  return { current, needed: 200 };
}
