import { Question } from '@/data/types';

export function checkAnswer(question: Question, studentAnswer: string | string[]): boolean {
  const { answerMode, correctAnswer, expectedElements } = question;

  if (answerMode === 'none') return true;

  if (answerMode === 'exact') {
    const student = Array.isArray(studentAnswer) ? studentAnswer[0] : studentAnswer;
    const correct = Array.isArray(correctAnswer) ? correctAnswer[0] : correctAnswer;
    return student.trim().toLowerCase() === correct.trim().toLowerCase();
  }

  if (answerMode === 'set') {
    const studentArr = Array.isArray(studentAnswer) ? studentAnswer : [studentAnswer];
    const correctArr = Array.isArray(correctAnswer) ? correctAnswer : [correctAnswer];

    if (expectedElements && expectedElements.length > 0) {
      const studentElements = parseSetElements(studentArr[0]);
      const normalizedExpected = expectedElements.map(normalize);
      const normalizedStudent = studentElements.map(normalize);
      return setsEqual(normalizedExpected, normalizedStudent);
    }

    const studentElements = parseSetElements(studentArr[0]);
    const correctElements = parseSetElements(correctArr[0]);
    return setsEqual(
      correctElements.map(normalize),
      studentElements.map(normalize)
    );
  }

  if (answerMode === 'contains') {
    const student = Array.isArray(studentAnswer) ? studentAnswer[0] : studentAnswer;
    const expected = expectedElements ?? [];
    const studentElements = parseSetElements(student).map(normalize);
    return expected.every(e => studentElements.includes(normalize(e)));
  }

  if (answerMode === 'notation') {
    const student = Array.isArray(studentAnswer) ? studentAnswer[0] : studentAnswer;
    const correct = Array.isArray(correctAnswer) ? correctAnswer[0] : correctAnswer;
    return normalizeNotation(student) === normalizeNotation(correct);
  }

  return false;
}

export function checkMultiSelect(question: Question, selected: string[]): boolean {
  const correct = Array.isArray(question.correctAnswer)
    ? question.correctAnswer
    : [question.correctAnswer];
  return setsEqual(correct.map(s => s.toLowerCase()), selected.map(s => s.toLowerCase()));
}

function parseSetElements(input: string): string[] {
  let cleaned = input.trim();

  // Handle "A = {...}" or "A={...}" — extract just the contents inside braces
  const braceMatch = cleaned.match(/\{([^}]*)\}/);
  if (braceMatch) {
    cleaned = braceMatch[1];
  } else {
    // Strip a leading "X = " or "X=" variable assignment prefix
    cleaned = cleaned.replace(/^[A-Za-z]\s*=\s*/, '');
  }

  return cleaned
    .split(/[,،、]/)
    .map(s => stripSurroundingQuotes(s.trim()))
    .filter(Boolean);
}

function stripSurroundingQuotes(s: string): string {
  return s.replace(/^["'`‘’“”]+|["'`‘’“”]+$/g, '').trim();
}

function normalize(s: string): string {
  return stripSurroundingQuotes(s)
    .toLowerCase()
    .replace(/\s+/g, '');  // collapse/remove all whitespace within each element
}

function normalizeNotation(s: string): string {
  return s
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/∈/g, ' ∈ ')
    .replace(/∉/g, ' ∉ ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function setsEqual(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((v, i) => v === sortedB[i]);
}
