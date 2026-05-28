'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lesson, Question, QuestionResult, GameSession } from '@/data/types';
import { checkAnswer, checkMultiSelect } from '@/lib/answerCheck';
import { calculatePoints, calculateStreakBonus, getTotalPossiblePoints } from '@/lib/scoreEngine';
import { getSession, saveSession, clearSession, markLessonComplete } from '@/lib/storage';
import ScoreBar from './ScoreBar';
import QuestionCard from './QuestionCard';
import HintPanel from './HintPanel';
import SolutionPanel from './SolutionPanel';
import ResultScreen from './ResultScreen';
import ResumePrompt from './ResumePrompt';

interface Props {
  lesson: Lesson;
}

export default function GameEngine({ lesson }: Props) {
  const allQuestions = lesson.sections.flatMap(s => s.questions);
  const totalQuestions = allQuestions.length;
  const totalPossible = getTotalPossiblePoints(allQuestions);

  // Resume prompt shown while we check localStorage
  const [resumeSession, setResumeSession] = useState<GameSession | null>(null);
  const [initialized, setInitialized] = useState(false);

  // Game state
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState<string | string[]>('');
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [score, setScore] = useState(0);
  const [xp, setXP] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [key, setKey] = useState(0);

  // Refs to always have latest values in callbacks without stale closures
  const scoreRef = useRef(0);
  const xpRef = useRef(0);
  const streakRef = useRef(0);
  const maxStreakRef = useRef(0);
  const resultsRef = useRef<QuestionResult[]>([]);
  const startTimeRef = useRef(Date.now());

  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { xpRef.current = xp; }, [xp]);
  useEffect(() => { streakRef.current = streak; }, [streak]);
  useEffect(() => { maxStreakRef.current = maxStreak; }, [maxStreak]);
  useEffect(() => { resultsRef.current = results; }, [results]);

  // On mount: check for saved session
  useEffect(() => {
    const saved = getSession();
    if (saved && saved.lessonId === lesson.lessonId && !saved.completed) {
      setResumeSession(saved);
    }
    setInitialized(true);
  }, [lesson.lessonId]);

  const applySession = (s: GameSession) => {
    setQuestionIndex(s.currentQuestionIndex);
    setScore(s.totalScore);
    setXP(s.totalXP);
    setStreak(s.streak);
    setMaxStreak(s.maxStreak);
    setResults(s.results);
    startTimeRef.current = s.startTime;
    // reset per-question state
    setAnswer('');
    setSubmitted(false);
    setCorrect(null);
    setHintsUsed(0);
    setKey(k => k + 1);
  };

  const handleContinue = () => {
    if (resumeSession) applySession(resumeSession);
    setResumeSession(null);
  };

  const resetToFresh = () => {
    clearSession();
    setQuestionIndex(0);
    setAnswer('');
    setSubmitted(false);
    setCorrect(null);
    setHintsUsed(0);
    setScore(0);
    setXP(0);
    setStreak(0);
    setMaxStreak(0);
    setResults([]);
    setGameOver(false);
    startTimeRef.current = Date.now();
    setKey(k => k + 1);
  };

  const handleStartOver = () => {
    resetToFresh();
    setResumeSession(null);
  };

  const currentQuestion: Question | undefined = allQuestions[questionIndex];

  const getCurrentSection = () => {
    let idx = 0;
    for (const section of lesson.sections) {
      if (questionIndex < idx + section.questions.length) return section.title;
      idx += section.questions.length;
    }
    return '';
  };

  const handleSubmit = useCallback(() => {
    if (!currentQuestion || submitted) return;
    if (!answer || (Array.isArray(answer) && answer.length === 0)) return;

    let isCorrect: boolean;
    if (currentQuestion.type === 'multiple-select') {
      isCorrect = checkMultiSelect(currentQuestion, Array.isArray(answer) ? answer : [answer]);
    } else if (currentQuestion.type === 'descriptive') {
      isCorrect = true;
    } else {
      isCorrect = checkAnswer(currentQuestion, answer);
    }

    const pts = calculatePoints(currentQuestion, isCorrect, hintsUsed);
    const newStreak = isCorrect ? streakRef.current + 1 : 0;
    const streakBonus = calculateStreakBonus(newStreak);

    setCorrect(isCorrect);
    setSubmitted(true);
    setFeedback(isCorrect ? 'correct' : 'wrong');
    setStreak(newStreak);
    setMaxStreak(prev => Math.max(prev, newStreak));
    setScore(prev => prev + pts);
    setXP(prev => prev + pts + streakBonus);
    setResults(prev => [...prev, { questionId: currentQuestion.id, correct: isCorrect, hintsUsed, pointsEarned: pts }]);

    setTimeout(() => setFeedback(null), 800);
  }, [currentQuestion, submitted, answer, hintsUsed]);

  const handleNext = useCallback(() => {
    const nextIndex = questionIndex + 1;
    const isComplete = nextIndex >= totalQuestions;

    // Use refs to read latest values — state has been updated by handleSubmit's re-render
    const session: GameSession = {
      lessonId: lesson.lessonId,
      currentSectionIndex: 0,
      currentQuestionIndex: nextIndex,
      totalScore: scoreRef.current,
      totalXP: xpRef.current,
      streak: streakRef.current,
      maxStreak: maxStreakRef.current,
      results: resultsRef.current,
      startTime: startTimeRef.current,
      completed: isComplete,
    };

    if (isComplete) {
      clearSession();
      markLessonComplete(lesson.lessonId, scoreRef.current);
      setGameOver(true);
    } else {
      saveSession(session);
      setQuestionIndex(nextIndex);
      setAnswer('');
      setSubmitted(false);
      setCorrect(null);
      setHintsUsed(0);
      setKey(k => k + 1);
    }
  }, [questionIndex, totalQuestions, lesson.lessonId]);

  const handleReplay = () => {
    resetToFresh();
  };

  const isAnswerEmpty =
    !answer ||
    (Array.isArray(answer) && answer.length === 0) ||
    (typeof answer === 'string' && answer.trim() === '');

  // Still checking localStorage — render nothing to avoid flash
  if (!initialized) return null;

  // Show resume prompt if there's a saved session
  if (resumeSession) {
    return (
      <ResumePrompt
        session={resumeSession}
        totalQuestions={totalQuestions}
        lessonTitle={lesson.title}
        onContinue={handleContinue}
        onStartOver={handleStartOver}
      />
    );
  }

  if (gameOver) {
    return (
      <ResultScreen
        lessonTitle={lesson.title}
        totalScore={score}
        totalXP={xp}
        maxStreak={maxStreak}
        results={results}
        totalPossible={totalPossible}
        onReplay={handleReplay}
      />
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50">
      <ScoreBar
        score={score}
        xp={xp}
        streak={streak}
        questionIndex={questionIndex}
        totalQuestions={totalQuestions}
        sectionTitle={getCurrentSection()}
        onRestart={handleStartOver}
      />

      <AnimatePresence>
        {feedback && (
          <motion.div
            key={feedback}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            <div className="text-8xl">
              {feedback === 'correct' ? '🎉' : '💪'}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={key}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25 }}
          >
            <div className="bg-white rounded-3xl shadow-lg border border-violet-100 p-6 mb-4">
              <QuestionCard
                question={currentQuestion}
                answer={answer}
                onAnswerChange={setAnswer}
                submitted={submitted}
                correct={correct}
              />

              <HintPanel
                hint={currentQuestion.hint}
                hintSteps={currentQuestion.hintSteps}
                onUseHint={() => setHintsUsed(h => h + 1)}
                hintsUsed={hintsUsed}
              />

              {submitted && (
                <SolutionPanel
                  solution={currentQuestion.solution}
                  solutionSteps={currentQuestion.solutionSteps}
                />
              )}
            </div>

            <div className="flex gap-3">
              {!submitted ? (
                <button
                  onClick={handleSubmit}
                  disabled={isAnswerEmpty}
                  className="flex-1 py-4 bg-gradient-to-r from-violet-600 to-purple-500 text-white rounded-2xl font-bold text-lg shadow-md hover:shadow-lg hover:from-violet-700 hover:to-purple-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="flex-1 py-4 bg-gradient-to-r from-green-500 to-emerald-400 text-white rounded-2xl font-bold text-lg shadow-md hover:shadow-lg hover:from-green-600 hover:to-emerald-500 transition-all cursor-pointer"
                >
                  {questionIndex + 1 >= totalQuestions ? '🏁 See Results' : 'Next Question →'}
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
