'use client';

interface Props {
  selected: string;
  onChange: (val: string) => void;
  submitted: boolean;
  correctAnswer: string;
}

export default function SymbolFill({ selected, onChange, submitted, correctAnswer }: Props) {
  const options = [
    { id: 'in', symbol: '∈', label: 'belongs to', color: 'blue' },
    { id: 'notin', symbol: '∉', label: 'does not belong to', color: 'orange' },
  ];

  const getStyle = (id: string) => {
    if (!submitted) {
      return selected === id
        ? 'border-violet-500 bg-violet-600 text-white scale-105 shadow-lg'
        : 'border-gray-200 bg-white text-gray-700 hover:border-violet-300 hover:bg-violet-50';
    }
    if (id === correctAnswer) return 'border-green-500 bg-green-500 text-white shadow-md';
    if (id === selected && id !== correctAnswer) return 'border-red-400 bg-red-500 text-white';
    return 'border-gray-200 bg-gray-100 text-gray-400';
  };

  return (
    <div className="flex gap-6 justify-center mt-6">
      {options.map(opt => (
        <button
          key={opt.id}
          onClick={() => !submitted && onChange(opt.id)}
          disabled={submitted}
          className={`flex flex-col items-center gap-2 py-5 px-8 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${getStyle(opt.id)}`}
        >
          <span className="text-4xl font-bold">{opt.symbol}</span>
          <span className="text-sm font-medium">{opt.label}</span>
        </button>
      ))}
    </div>
  );
}
