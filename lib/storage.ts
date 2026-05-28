'use client';

import { PlayerProgress, GameSession } from '@/data/types';

const PROGRESS_KEY = 'studyapp_progress';
const SESSION_KEY = 'studyapp_session';

export function getProgress(): PlayerProgress {
  if (typeof window === 'undefined') return defaultProgress();
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : defaultProgress();
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress: PlayerProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function markLessonComplete(lessonId: string, score: number): void {
  const progress = getProgress();
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }
  const prev = progress.bestScores[lessonId] ?? 0;
  progress.bestScores[lessonId] = Math.max(prev, score);
  progress.totalXP += score;
  progress.level = Math.floor(progress.totalXP / 200) + 1;
  progress.lastPlayed = lessonId;
  saveProgress(progress);
}

export function getSession(): GameSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: GameSession): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(SESSION_KEY);
}

function defaultProgress(): PlayerProgress {
  return { totalXP: 0, level: 1, completedLessons: [], bestScores: {} };
}
