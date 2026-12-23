import { previousWeek, startOfWeek } from "./weeks";

type GoalLookup = (weekStart: number) => number;

function goalMetChecker(workoutStarts: number[], goalForWeek: GoalLookup) {
	const perWeek = new Map<number, number>();
	for (const startedAt of workoutStarts) {
		const week = startOfWeek(startedAt);
		perWeek.set(week, (perWeek.get(week) ?? 0) + 1);
	}

	return (week: number) => {
		const goal = goalForWeek(week);
		return goal > 0 && (perWeek.get(week) ?? 0) >= goal;
	};
}

export function currentStreak(
	workoutStarts: number[],
	goalForWeek: GoalLookup,
	now: number,
): number {
	const metGoal = goalMetChecker(workoutStarts, goalForWeek);

	let week = startOfWeek(now);
	if (!metGoal(week)) {
		week = previousWeek(week);
	}

	let streak = 0;
	while (metGoal(week)) {
		streak += 1;
		week = previousWeek(week);
	}
	return streak;
}

export function bestStreak(
	workoutStarts: number[],
	goalForWeek: GoalLookup,
	now: number,
): number {
	if (workoutStarts.length === 0) {
		return 0;
	}

	const metGoal = goalMetChecker(workoutStarts, goalForWeek);
	const firstWeek = startOfWeek(Math.min(...workoutStarts));

	let week = startOfWeek(now);
	let run = 0;
	let best = 0;
	while (week >= firstWeek) {
		run = metGoal(week) ? run + 1 : 0;
		best = Math.max(best, run);
		week = previousWeek(week);
	}
	return best;
}
