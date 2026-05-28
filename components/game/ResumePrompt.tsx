'use client';

import { GameSession } from '@/data/types';

interface Props {
  session: GameSession;
  totalQuestions: number;
  lessonTitle: string;
  onContinue: () => void;
  onStartOver: () => void;
}

export default function ResumePrompt({ session, totalQuestions, lessonTitle, onContinue, onStartOver }: Props) {
  const pct = totalQuestions > 0 ? Math.round((session.currentQuestionIndex / totalQuestions) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-sm w-full bg-white rounded-3xl shadow-2xl border border-violet-100 overflow-hidden">
        <div className="bg-gradient-to-r from-violet-600 to-purple-500 px-6 pt-8 pb-6 text-white text-center">
          <div className="text-5xl mb-3">📖</div>
          <h2 className="text-xl font-bold">Welcome back!</h2>
          <p className="text-violet-200 text-sm mt-1">{lessonTitle}</p>
        </div>

        <div className="p-6 space-y-5">
          <div className="bg-violet-50 rounded-2xl p-4 space-y-3">
            <p className="text-sm font-semibold text-gray-600">Your saved progress</p>

            <div className="flex justify-between text-sm text-gray-500">
              <span>Questions done</span>
              <span className="font-bold text-violet-700">
                {session.currentQuestionIndex} / {totalQuestions}
              </span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-violet-500 to-purple-400 h-2 rounded-full transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="flex gap-3 pt-1">
              <div className="flex-1 bg-yellow-50 rounded-xl p-2 text-center">
                <div className="text-lg font-bold text-yellow-600">{session.totalScore}</div>
                <div className="text-xs text-yellow-500">pts</div>
              </div>
              <div className="flex-1 bg-blue-50 rounded-xl p-2 text-center">
                <div className="text-lg font-bold text-blue-600">+{session.totalXP} XP</div>
                <div className="text-xs text-blue-500">earned</div>
              </div>
              <div className="flex-1 bg-orange-50 rounded-xl p-2 text-center">
                <div className="text-lg font-bold text-orange-500">🔥 {session.maxStreak}</div>
                <div className="text-xs text-orange-400">streak</div>
              </div>
            </div>
          </div>

          <button
            onClick={onContinue}
            className="w-full py-4 bg-gradient-to-r from-violet-600 to-purple-500 text-white rounded-2xl font-bold text-base shadow-md hover:shadow-lg hover:from-violet-700 hover:to-purple-600 transition-all cursor-pointer"
          >
            ▶ Continue from Q{session.currentQuestionIndex + 1}
          </button>

          <button
            onClick={onStartOver}
            className="w-full py-3 border-2 border-gray-200 text-gray-500 rounded-2xl font-medium text-sm hover:border-red-300 hover:text-red-500 hover:bg-red-50 transition-all cursor-pointer"
          >
            ↺ Start over from the beginning
          </button>
        </div>
      </div>
    </div>
  );
}
