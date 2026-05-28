export type QuestionType =
  | 'multiple-select'
  | 'true-false'
  | 'symbol-fill'
  | 'text-input'
  | 'descriptive';

export type Difficulty = 'easy' | 'medium' | 'hard';
export type Subject = 'mathematics' | 'science' | 'english';
export type AnswerMode = 'set' | 'exact' | 'contains' | 'notation' | 'none';

export interface HintStep {
  text: string;
}

export interface SolutionStep {
  step: number;
  text: string;
}

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  groupId?: string;
  number: string;
  type: QuestionType;
  section: string;
  question: string;
  context?: string;
  options?: QuestionOption[];
  correctAnswer: string | string[];
  answerMode: AnswerMode;
  expectedElements?: string[];
  hint: string;
  hintSteps: HintStep[];
  solution: string;
  solutionSteps: SolutionStep[];
  points: number;
  difficulty: Difficulty;
}

export interface LessonSection {
  sectionId: string;
  title: string;
  questions: Question[];
}

export interface Lesson {
  lessonId: string;
  title: string;
  subtitle: string;
  subject: Subject;
  class: number;
  icon: string;
  color: string;
  gradient: string;
  sections: LessonSection[];
}

export interface QuestionResult {
  questionId: string;
  correct: boolean;
  hintsUsed: number;
  pointsEarned: number;
}

export interface GameSession {
  lessonId: string;
  currentSectionIndex: number;
  currentQuestionIndex: number;
  totalScore: number;
  totalXP: number;
  streak: number;
  maxStreak: number;
  results: QuestionResult[];
  startTime: number;
  completed: boolean;
}

export interface PlayerProgress {
  totalXP: number;
  level: number;
  completedLessons: string[];
  bestScores: Record<string, number>;
  lastPlayed?: string;
}
