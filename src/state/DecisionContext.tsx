import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type { Decision } from '../types/decision';

type DecisionContextValue = {
  currentDecision: Decision | null;
  decisions: Decision[];
  addDecision: (decision: Decision) => void;
  setCurrentDecision: (decision: Decision) => void;
  removeDecision: (id: string) => void;
};

const DecisionContext = createContext<DecisionContextValue | undefined>(undefined);

type DecisionProviderProps = {
  children: ReactNode;
};

export function DecisionProvider({ children }: DecisionProviderProps) {
  const [currentDecision, setCurrentDecisionState] = useState<Decision | null>(null);
  const [decisions, setDecisions] = useState<Decision[]>([]);

  const addDecision = useCallback((decision: Decision) => {
    setDecisions((prevDecisions) => [...prevDecisions, decision]);
  }, []);

  const setCurrentDecision = useCallback((decision: Decision) => {
    setCurrentDecisionState(decision);
  }, []);

  const removeDecision = useCallback((id: string) => {
    setDecisions((prevDecisions) =>
      prevDecisions.filter((decision) => decision.id !== id),
    );

    setCurrentDecisionState((prevCurrentDecision) =>
      prevCurrentDecision?.id === id ? null : prevCurrentDecision,
    );
  }, []);

  const value = useMemo(
    () => ({
      currentDecision,
      decisions,
      addDecision,
      setCurrentDecision,
      removeDecision,
    }),
    [addDecision, currentDecision, decisions, removeDecision, setCurrentDecision],
  );

  return <DecisionContext.Provider value={value}>{children}</DecisionContext.Provider>;
}

export function useDecision(): DecisionContextValue {
  const context = useContext(DecisionContext);

  if (!context) {
    throw new Error('useDecision must be used within a DecisionProvider');
  }

  return context;
}
