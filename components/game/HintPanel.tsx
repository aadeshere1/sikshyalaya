'use client';

import { useState } from 'react';
import { HintStep } from '@/data/types';
import LatexRenderer from '@/components/LatexRenderer';

interface Props {
  hint: string;
  hintSteps: HintStep[];
  onUseHint: () => void;
  hintsUsed: number;
}

export default function HintPanel({ hint, hintSteps, onUseHint, hintsUsed }: Props) {
  const [open, setOpen] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState(0);

  const handleOpen = () => {
    if (!open) {
      setOpen(true);
      onUseHint();
    }
  };

  const revealNextStep = () => {
    if (visibleSteps < hintSteps.length) {
      setVisibleSteps(v => v + 1);
      onUseHint();
    }
  };

  return (
    <div className="mt-4">
      {!open ? (
        <button
          onClick={handleOpen}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium py-2 px-4 rounded-xl hover:bg-blue-50 transition-colors border border-blue-200 cursor-pointer"
        >
          💡 Need a hint?
          <span className="text-xs text-blue-400">(-30% points per hint)</span>
        </button>
      ) : (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-blue-700 font-semibold">
            💡 Hint
          </div>
          <LatexRenderer text={hint} className="text-blue-800 text-sm" />
          {hintSteps.length > 0 && (
            <div className="space-y-2 mt-3">
              {hintSteps.slice(0, visibleSteps).map((step, i) => (
                <div key={i} className="flex gap-2 text-sm text-blue-700 bg-white/70 rounded-xl p-3">
                  <span className="text-blue-400 font-bold shrink-0">→</span>
                  <LatexRenderer text={step.text} />
                </div>
              ))}
              {visibleSteps < hintSteps.length && (
                <button
                  onClick={revealNextStep}
                  className="text-sm text-blue-600 hover:text-blue-800 underline cursor-pointer"
                >
                  Show next hint step ({hintSteps.length - visibleSteps} more)
                </button>
              )}
            </div>
          )}
          {hintsUsed > 0 && (
            <p className="text-xs text-blue-400">
              Hints used: {hintsUsed} (-{Math.min(hintsUsed * 30, 90)}% of base points)
            </p>
          )}
        </div>
      )}
    </div>
  );
}
