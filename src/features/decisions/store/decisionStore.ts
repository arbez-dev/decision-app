export type Decision = {
  id: string;
  title: string;
  priceCents: number;
  createdAt: string;
  scorePercent: number;
  status: 'bought' | 'skipped';
};

export function useDecisions(): { decisions: Decision[] } {
  return {
    decisions: [],
  };
}

function getStartOfWeek(date: Date) {
  const start = new Date(date);
  const day = start.getDay();
  const diff = day === 0 ? -6 : 1 - day; // Monday start
  start.setDate(start.getDate() + diff);
  start.setHours(0, 0, 0, 0);
  return start;
}

function isInCurrentWeek(date: Date, now: Date) {
  const weekStart = getStartOfWeek(now).getTime();
  const nextWeekStart = weekStart + 7 * 24 * 60 * 60 * 1000;
  const ts = date.getTime();
  return ts >= weekStart && ts < nextWeekStart;
}

function isInCurrentMonth(date: Date, now: Date) {
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth()
  );
}

export function useDecisionStats(): {
  savedThisWeekCents: number;
  reviewedCount: number;
  totalCount: number;
  monthScorePercent: number;
  biggestDecisionCents: number;
  progressCurrentCents: number;
  progressTargetCents: number;
  progressPercent: number;
} {
  const { decisions } = useDecisions();
  const now = new Date();

  const decisionsThisWeek = decisions.filter((decision) =>
    isInCurrentWeek(new Date(decision.createdAt), now)
  );
  const skippedThisWeek = decisionsThisWeek.filter(
    (decision) => decision.status === 'skipped'
  );
  const savedThisWeekCents = skippedThisWeek.reduce(
    (sum, decision) => sum + decision.priceCents,
    0
  );

  const reviewedCount = decisions.length;
  const totalCount = decisions.length;

  const decisionsThisMonth = decisions.filter((decision) =>
    isInCurrentMonth(new Date(decision.createdAt), now)
  );
  const monthScorePercent =
    decisionsThisMonth.length > 0
      ? Math.round(
          decisionsThisMonth.reduce((sum, decision) => sum + decision.scorePercent, 0) /
            decisionsThisMonth.length
        )
      : 0;

  const biggestDecisionCents = decisions.reduce(
    (max, decision) => Math.max(max, decision.priceCents),
    0
  );

  // Using a fixed target (2400 EUR) for dashboard progress until user-configurable goals exist.
  const progressTargetCents = 240000;
  const progressCurrentCents = savedThisWeekCents;
  const progressPercent =
    progressTargetCents > 0
      ? Math.max(0, Math.min(1, progressCurrentCents / progressTargetCents))
      : 0;

  return {
    savedThisWeekCents,
    reviewedCount,
    totalCount,
    monthScorePercent,
    biggestDecisionCents,
    progressCurrentCents,
    progressTargetCents,
    progressPercent,
  };
}
