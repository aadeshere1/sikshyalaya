'use client';

interface Props {
  value: string;
  onChange: (val: string) => void;
  submitted: boolean;
}

export default function DescriptiveAnswer({ value, onChange, submitted }: Props) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-500">Write your answer below. The model answer will be revealed after you submit.</p>
      <textarea
        value={value}
        onChange={e => !submitted && onChange(e.target.value)}
        disabled={submitted}
        placeholder="Write your answer here..."
        rows={4}
        className={`w-full p-4 rounded-xl border-2 text-base transition-colors outline-none resize-none ${
          submitted
            ? 'border-blue-300 bg-blue-50 cursor-default'
            : 'border-gray-300 focus:border-violet-500'
        }`}
      />
      {submitted && (
        <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
          ℹ️ Compare your answer with the model answer below.
        </div>
      )}
    </div>
  );
}
