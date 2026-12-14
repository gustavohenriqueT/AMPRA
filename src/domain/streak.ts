import { previousWeek, startOfWeek } from "./weeks";

export function currentStreak(
	workoutStarts: number[],
	goalForWeek: (weekStart: number) => number,
	now: number,
): number {
	const perWeek = new Map<number, number>();
	for (const startedAt of workoutStarts) {
		const week = startOfWeek(startedAt);
		perWeek.set(week, (perWeek.get(week) ?? 0) + 1);
	}

	const metGoal = (week: number) => {
		const goal = goalForWeek(week);
		return goal > 0 && (perWeek.get(week) ?? 0) >= goal;
	};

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
