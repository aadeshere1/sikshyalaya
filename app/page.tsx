import Link from 'next/link';
import { getAllLessons } from '@/lib/lessons';

export default function HomePage() {
  const lessons = getAllLessons();

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="text-6xl mb-4">📚</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Study Game</h1>
          <p className="text-gray-500">Class 6 — Learn through play!</p>
        </div>

        <div className="space-y-4">
          {lessons.map(lesson => (
            <Link
              key={lesson.lessonId}
              href={`/game/${lesson.lessonId}`}
              className="block bg-white rounded-3xl shadow-md border border-violet-100 p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${lesson.gradient} flex items-center justify-center text-3xl shadow-md`}>
                  {lesson.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-gray-800">{lesson.title}</h2>
                    <span className="text-xs bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full font-medium">
                      Class {lesson.class}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">{lesson.subtitle}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-gray-400">
                      📝 {lesson.sections.reduce((s: number, sec: { questions: unknown[] }) => s + sec.questions.length, 0)} questions
                    </span>
                    <span className="text-xs text-gray-400">
                      {lesson.sections.length} sections
                    </span>
                  </div>
                </div>
                <div className="text-violet-400 text-xl">›</div>
              </div>
            </Link>
          ))}
        </div>

        <p className="text-center text-gray-400 text-sm mt-10">
          More subjects coming soon! 🚀
        </p>
      </div>
    </div>
  );
}
