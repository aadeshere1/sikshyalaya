'use client';

import { useState } from 'react';

interface Props {
  score: number;
  xp: number;
  streak: number;
  questionIndex: number;
  totalQuestions: number;
  sectionTitle: string;
  onRestart: () => void;
}

export default function ScoreBar({ score, xp, streak, questionIndex, totalQuestions, sectionTitle, onRestart }: Props) {
  const progress = totalQuestions > 0 ? (questionIndex / totalQuestions) * 100 : 0;
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="bg-white/80 backdrop-blur-sm border-b border-violet-100 px-4 py-3 sticky top-0 z-10">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold">
              ⭐ {score} pts
            </div>
            <div className="flex items-center gap-1.5 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
              ✨ {xp} XP
            </div>
            {streak >= 2 && (
              <div className="flex items-center gap-1 bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                🔥 {streak}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 font-medium">
              {questionIndex} / {totalQuestions}
            </span>

            {confirming ? (
              <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 rounded-xl px-2 py-1">
                <span className="text-xs text-red-500 font-medium">Reset?</span>
                <button
                  onClick={() => { onRestart(); setConfirming(false); }}
                  className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-lg font-bold hover:bg-red-600 cursor-pointer"
                >
                  Yes
                </button>
                <button
                  onClick={() => setConfirming(false)}
                  className="text-xs text-gray-400 hover:text-gray-600 cursor-pointer px-1"
                >
                  No
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirming(true)}
                title="Start over"
                className="text-gray-300 hover:text-red-400 transition-colors text-lg cursor-pointer leading-none"
              >
                ↺
              </button>
            )}
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-violet-500 to-purple-400 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1.5 truncate">{sectionTitle}</p>
      </div>
    </div>
  );
}
