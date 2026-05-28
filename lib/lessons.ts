import { Lesson } from '@/data/types';
import mathSetsData from '@/data/lessons/math-6-ch1-sets.json';

export function getAllLessons(): Lesson[] {
  return [mathSetsData as Lesson];
}

export function getLessonById(id: string): Lesson | null {
  const lessons = getAllLessons();
  return lessons.find(l => l.lessonId === id) ?? null;
}
