'use client';

import { useRef } from 'react';

interface Props {
  value: string;
  onChange: (val: string) => void;
  submitted: boolean;
  correct: boolean | null;
  placeholder?: string;
}

const MATH_SYMBOLS = [
  { label: '∈', title: 'belongs to' },
  { label: '∉', title: 'does not belong to' },
  { label: '{', title: 'open curly bracket' },
  { label: '}', title: 'close curly bracket' },
  { label: '≤', title: 'less than or equal' },
  { label: '≥', title: 'greater than or equal' },
];

export default function TextAnswer({ value, onChange, submitted, correct, placeholder }: Props) {
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const insertSymbol = (sym: string) => {
    const el = inputRef.current;
    if (!el || submitted) return;
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const newVal = value.slice(0, start) + sym + value.slice(end);
    onChange(newVal);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + sym.length, start + sym.length);
    }, 0);
  };

  const borderColor = !submitted
    ? 'border-gray-300 focus:border-violet-500'
    : correct
    ? 'border-green-500 bg-green-50'
    : 'border-red-400 bg-red-50';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {MATH_SYMBOLS.map(sym => (
          <button
            key={sym.label}
            onClick={() => insertSymbol(sym.label)}
            disabled={submitted}
            title={sym.title}
            className="px-3 py-1.5 bg-violet-100 hover:bg-violet-200 text-violet-800 rounded-lg text-lg font-mono border border-violet-200 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {sym.label}
          </button>
        ))}
      </div>
      <textarea
        ref={inputRef}
        value={value}
        onChange={e => !submitted && onChange(e.target.value)}
        disabled={submitted}
        placeholder={placeholder ?? 'Type your answer here...'}
        rows={3}
        className={`w-full p-4 rounded-xl border-2 text-lg font-mono transition-colors outline-none resize-none ${borderColor} disabled:cursor-default`}
      />
      {submitted && (
        <div className={`flex items-center gap-2 text-sm font-medium ${correct ? 'text-green-600' : 'text-red-500'}`}>
          {correct ? '✓ Correct!' : '✗ Not quite — check the solution below.'}
        </div>
      )}
    </div>
  );
}
