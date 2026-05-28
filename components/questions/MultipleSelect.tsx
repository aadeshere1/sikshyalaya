'use client';

import { QuestionOption } from '@/data/types';
import LatexRenderer from '@/components/LatexRenderer';

interface Props {
  options: QuestionOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  submitted: boolean;
  correctAnswer: string[];
}

export default function MultipleSelect({ options, selected, onChange, submitted, correctAnswer }: Props) {
  const toggle = (id: string) => {
    if (submitted) return;
    if (selected.includes(id)) {
      onChange(selected.filter(s => s !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  const getStyle = (id: string) => {
    if (!submitted) {
      return selected.includes(id)
        ? 'border-violet-500 bg-violet-50 shadow-md'
        : 'border-gray-200 bg-white hover:border-violet-300 hover:bg-violet-50/40';
    }
    const isCorrect = correctAnswer.includes(id);
    const isSelected = selected.includes(id);
    if (isCorrect) return 'border-green-500 bg-green-50';
    if (isSelected && !isCorrect) return 'border-red-400 bg-red-50';
    return 'border-gray-200 bg-white opacity-60';
  };

  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-500 font-medium mb-4">Select all that apply:</p>
      {options.map(opt => (
        <button
          key={opt.id}
          onClick={() => toggle(opt.id)}
          disabled={submitted}
          className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-start gap-3 cursor-pointer ${getStyle(opt.id)}`}
        >
          <div className={`w-6 h-6 rounded-md border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
            selected.includes(opt.id) ? 'bg-violet-600 border-violet-600' : 'border-gray-300'
          } ${submitted && correctAnswer.includes(opt.id) ? 'bg-green-500 border-green-500' : ''}`}>
            {(selected.includes(opt.id) || (submitted && correctAnswer.includes(opt.id))) && (
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span className="flex-1">
            <strong className="text-violet-700 mr-2">{opt.id.toUpperCase()})</strong>
            <LatexRenderer text={opt.text} />
          </span>
        </button>
      ))}
    </div>
  );
}
