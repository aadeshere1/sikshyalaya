'use client';

interface Props {
  selected: string;
  onChange: (val: string) => void;
  submitted: boolean;
  correctAnswer: string;
  options: { id: string; text: string }[];
}

export default function TrueFalse({ selected, onChange, submitted, correctAnswer, options }: Props) {
  const getStyle = (id: string) => {
    if (!submitted) {
      return selected === id
        ? 'border-violet-500 bg-violet-600 text-white scale-105 shadow-lg'
        : 'border-gray-200 bg-white text-gray-700 hover:border-violet-300 hover:bg-violet-50';
    }
    if (id === correctAnswer) return 'border-green-500 bg-green-500 text-white scale-105 shadow-md';
    if (id === selected && id !== correctAnswer) return 'border-red-400 bg-red-500 text-white';
    return 'border-gray-200 bg-gray-100 text-gray-400';
  };

  return (
    <div className="flex gap-4 justify-center mt-4">
      {options.map(opt => (
        <button
          key={opt.id}
          onClick={() => !submitted && onChange(opt.id)}
          disabled={submitted}
          className={`flex-1 max-w-[180px] py-5 px-6 rounded-2xl border-2 text-xl font-bold transition-all duration-200 cursor-pointer ${getStyle(opt.id)}`}
        >
          {opt.id === 'true' ? '✓ ' : '✗ '}
          {opt.text}
        </button>
      ))}
    </div>
  );
}
