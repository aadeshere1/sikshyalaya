'use client';

import { useRouter } from 'next/navigation';
import { QuestionResult } from '@/data/types';
import { calculateStars } from '@/lib/scoreEngine';

interface Props {
  lessonTitle: string;
  totalScore: number;
  totalXP: number;
  maxStreak: number;
  results: QuestionResult[];
  totalPossible: number;
  onReplay: () => void;
}

export default function ResultScreen({
  lessonTitle,
  totalScore,
  totalXP,
  maxStreak,
  results,
  totalPossible,
  onReplay,
}: Props) {
  const router = useRouter();
  const stars = calculateStars(results, totalPossible);
  const correct = results.filter(r => r.correct).length;
  const total = results.length;
  const percentage = totalPossible > 0 ? Math.round((totalScore / totalPossible) * 100) : 0;

  const starEmojis = ['⭐', '⭐', '⭐'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-violet-600 to-purple-500 p-8 text-center text-white">
          <div className="text-6xl mb-2">
            {stars === 3 ? '🏆' : stars === 2 ? '🎉' : stars === 1 ? '👍' : '💪'}
          </div>
          <h2 className="text-2xl font-bold mb-1">
            {stars === 3 ? 'Outstanding!' : stars === 2 ? 'Great job!' : stars === 1 ? 'Good effort!' : 'Keep practicing!'}
          </h2>
          <p className="text-violet-200 text-sm">{lessonTitle}</p>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex justify-center gap-2 text-4xl my-2">
            {starEmojis.map((star, i) => (
              <span key={i} className={i < stars ? 'opacity-100' : 'opacity-20 grayscale'}>
                {star}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-center">
              <div className="text-3xl font-bold text-yellow-600">{totalScore}</div>
              <div className="text-xs text-yellow-500 font-medium mt-1">Points Earned</div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-center">
              <div className="text-3xl font-bold text-blue-600">+{totalXP} XP</div>
              <div className="text-xs text-blue-500 font-medium mt-1">Experience</div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center">
              <div className="text-3xl font-bold text-green-600">{correct}/{total}</div>
              <div className="text-xs text-green-500 font-medium mt-1">Correct Answers</div>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 text-center">
              <div className="text-3xl font-bold text-orange-600">🔥 {maxStreak}</div>
              <div className="text-xs text-orange-500 font-medium mt-1">Best Streak</div>
            </div>
          </div>

          <div className="bg-gray-100 rounded-full h-4 overflow-hidden">
            <div
              className="h-4 rounded-full bg-gradient-to-r from-violet-500 to-purple-400 transition-all duration-1000"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <p className="text-center text-gray-500 text-sm">{percentage}% score</p>

          <div className="flex gap-3 pt-2">
            <button
              onClick={onReplay}
              className="flex-1 py-3 border-2 border-violet-500 text-violet-600 rounded-2xl font-bold hover:bg-violet-50 transition-colors cursor-pointer"
            >
              🔄 Play Again
            </button>
            <button
              onClick={() => router.push('/')}
              className="flex-1 py-3 bg-violet-600 text-white rounded-2xl font-bold hover:bg-violet-700 transition-colors cursor-pointer"
            >
              🏠 Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
