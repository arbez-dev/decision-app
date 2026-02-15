import type { Question } from '../types/decision';

export type TrafficCounts = {
  green: number;
  yellow: number;
  red: number;
  total: number;
};

export type PieShares = {
  green: number;
  yellow: number;
  red: number;
};

export function computeTrafficCounts(questions: Question[]): TrafficCounts {
  return questions.reduce<TrafficCounts>(
    (counts, question) => {
      if (question.answer === 'green') counts.green += 1;
      if (question.answer === 'yellow') counts.yellow += 1;
      if (question.answer === 'red') counts.red += 1;
      counts.total += 1;
      return counts;
    },
    { green: 0, yellow: 0, red: 0, total: 0 },
  );
}

export function computeScorePlaceholder(_questions: Question[]): number {
  return 0;
}

export function computePieShares(counts: TrafficCounts): PieShares {
  if (counts.total === 0) {
    return { green: 0, yellow: 0, red: 0 };
  }

  return {
    green: counts.green / counts.total,
    yellow: counts.yellow / counts.total,
    red: counts.red / counts.total,
  };
}
