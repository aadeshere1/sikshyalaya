'use client';

import { useState } from 'react';
import { SolutionStep } from '@/data/types';
import LatexRenderer from '@/components/LatexRenderer';

interface Props {
  solution: string;
  solutionSteps: SolutionStep[];
}

export default function SolutionPanel({ solution, solutionSteps }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  return (
    <div className="mt-4 bg-green-50 border border-green-200 rounded-2xl p-4 space-y-3">
      <div className="flex items-center gap-2 text-green-700 font-semibold text-base">
        ✅ Model Answer & Solution
      </div>
      <LatexRenderer text={solution} className="text-green-800 font-medium" block />
      {solutionSteps.length > 0 && (
        <div>
          <button
            onClick={() => setShowSteps(s => !s)}
            className="text-sm text-green-600 hover:text-green-800 underline font-medium cursor-pointer"
          >
            {showSteps ? 'Hide step-by-step solution' : 'Show step-by-step solution'}
          </button>
          {showSteps && (
            <div className="mt-3 space-y-2">
              {solutionSteps.map(step => (
                <div key={step.step} className="flex gap-3 bg-white/70 rounded-xl p-3">
                  <span className="w-7 h-7 rounded-full bg-green-200 text-green-700 text-sm font-bold flex items-center justify-center shrink-0">
                    {step.step}
                  </span>
                  <LatexRenderer text={step.text} className="text-sm text-green-800 pt-0.5" />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
