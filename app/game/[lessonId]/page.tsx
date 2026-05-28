import { notFound } from 'next/navigation';
import { getLessonById, getAllLessons } from '@/lib/lessons';
import GameEngine from '@/components/game/GameEngine';

// Pre-generate a static page for every lesson at build time
export function generateStaticParams() {
  return getAllLessons().map(l => ({ lessonId: l.lessonId }));
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = getLessonById(lessonId);

  if (!lesson) notFound();

  return <GameEngine lesson={lesson} />;
}
