'use client';

import { Question } from '@/data/types';
import LatexRenderer from '@/components/LatexRenderer';
import MultipleSelect from '@/components/questions/MultipleSelect';
import TrueFalse from '@/components/questions/TrueFalse';
import SymbolFill from '@/components/questions/SymbolFill';
import TextAnswer from '@/components/questions/TextAnswer';
import DescriptiveAnswer from '@/components/questions/DescriptiveAnswer';

interface Props {
  question: Question;
  answer: string | string[];
  onAnswerChange: (val: string | string[]) => void;
  submitted: boolean;
  correct: boolean | null;
}

export default function QuestionCard({ question, answer, onAnswerChange, submitted, correct }: Props) {
  const difficultyColors: Record<string, string> = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    hard: 'bg-red-100 text-red-700',
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-semibold bg-violet-100 text-violet-700 px-3 py-1 rounded-full">
          Q{question.number}
        </span>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${difficultyColors[question.difficulty]}`}>
          {question.difficulty}
        </span>
        <span className="text-xs font-medium text-gray-400 ml-auto">
          {question.points} pts
        </span>
      </div>

      {question.context && (
        <div className="bg-violet-50 border border-violet-200 rounded-xl p-4">
          <LatexRenderer text={question.context} className="text-violet-800 font-medium text-sm" block />
        </div>
      )}

      <div className="text-gray-800 text-lg font-medium leading-relaxed">
        <LatexRenderer text={question.question} block />
      </div>

      <div className="mt-4">
        {question.type === 'multiple-select' && (
          <MultipleSelect
            options={question.options ?? []}
            selected={Array.isArray(answer) ? answer : answer ? [answer] : []}
            onChange={val => onAnswerChange(val)}
            submitted={submitted}
            correctAnswer={Array.isArray(question.correctAnswer) ? question.correctAnswer : [question.correctAnswer]}
          />
        )}
        {question.type === 'true-false' && (
          <TrueFalse
            selected={Array.isArray(answer) ? answer[0] ?? '' : answer}
            onChange={val => onAnswerChange(val)}
            submitted={submitted}
            correctAnswer={Array.isArray(question.correctAnswer) ? question.correctAnswer[0] : question.correctAnswer}
            options={question.options ?? []}
          />
        )}
        {question.type === 'symbol-fill' && (
          <SymbolFill
            selected={Array.isArray(answer) ? answer[0] ?? '' : answer}
            onChange={val => onAnswerChange(val)}
            submitted={submitted}
            correctAnswer={Array.isArray(question.correctAnswer) ? question.correctAnswer[0] : question.correctAnswer}
          />
        )}
        {question.type === 'text-input' && (
          <TextAnswer
            value={Array.isArray(answer) ? answer[0] ?? '' : answer}
            onChange={val => onAnswerChange(val)}
            submitted={submitted}
            correct={correct}
          />
        )}
        {question.type === 'descriptive' && (
          <DescriptiveAnswer
            value={Array.isArray(answer) ? answer[0] ?? '' : answer}
            onChange={val => onAnswerChange(val)}
            submitted={submitted}
          />
        )}
      </div>
    </div>
  );
}
