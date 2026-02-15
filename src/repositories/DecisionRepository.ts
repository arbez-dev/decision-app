import type { Decision } from '../types/decision';

export interface DecisionRepository {
  saveDecision(decision: Decision): Promise<void>;
  getAllDecisions(): Promise<Decision[]>;
  deleteDecision(id: string): Promise<void>;
}

class InMemoryDecisionRepository implements DecisionRepository {
  private decisions: Decision[] = [];

  async saveDecision(decision: Decision): Promise<void> {
    const index = this.decisions.findIndex(
      (existingDecision) => existingDecision.id === decision.id,
    );

    if (index >= 0) {
      this.decisions[index] = decision;
      return;
    }

    this.decisions.push(decision);
  }

  async getAllDecisions(): Promise<Decision[]> {
    return [...this.decisions];
  }

  async deleteDecision(id: string): Promise<void> {
    this.decisions = this.decisions.filter(
      (existingDecision) => existingDecision.id !== id,
    );
  }
}

let repository: DecisionRepository = new InMemoryDecisionRepository();

export const setDecisionRepository = (nextRepository: DecisionRepository): void => {
  repository = nextRepository;
};

export const saveDecision = async (decision: Decision): Promise<void> => {
  await repository.saveDecision(decision);
};

export const getAllDecisions = async (): Promise<Decision[]> => {
  return repository.getAllDecisions();
};

export const deleteDecision = async (id: string): Promise<void> => {
  await repository.deleteDecision(id);
};
