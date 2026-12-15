export type GoalChange = {
	effectiveFrom: number;
	weeklyGoal: number;
};

export function goalForWeek(history: GoalChange[], weekStart: number): number {
	const sorted = [...history].sort((a, b) => a.effectiveFrom - b.effectiveFrom);
	const [first] = sorted;
	if (!first) {
		return 0;
	}

	let goal = first.weeklyGoal;
	for (const change of sorted) {
		if (change.effectiveFrom <= weekStart) {
			goal = change.weeklyGoal;
		}
	}
	return goal;
}

export const MIN_WEEKLY_GOAL = 1;
export const MAX_WEEKLY_GOAL = 7;

export function isValidWeeklyGoal(goal: number): boolean {
	return (
		Number.isInteger(goal) && goal >= MIN_WEEKLY_GOAL && goal <= MAX_WEEKLY_GOAL
	);
}
