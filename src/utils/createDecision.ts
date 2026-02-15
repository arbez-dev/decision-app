import { questionCatalog } from '../data/questionCatalog';
import type { Decision } from '../types/decision';

export function createNewDecision(): Decision {
  const questions = questionCatalog.flatMap((section) =>
    section.questions.map((question) => ({
      id: question.id,
      text: question.text,
      answer: null,
    })),
  );

  return {
    id: Date.now().toString(),
    product: '',
    price: 0,
    category: '',
    questions,
    score: 0,
    createdAt: new Date().toISOString(),
  };
}
