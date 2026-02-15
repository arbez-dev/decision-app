export type AnswerValue = 'green' | 'yellow' | 'red' | null;

export interface Question {
  id: string;
  text: string;
  answer: AnswerValue;
}

export interface Decision {
  id: string;
  product: string;
  price: number;
  category: string;
  questions: Question[];
  score: number;
  createdAt: string;
}
