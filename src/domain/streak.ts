import { previousWeek, startOfWeek } from "./weeks";

export function currentStreak(
	workoutStarts: number[],
	weeklyGoal: number,
	now: number,
): number {
	if (weeklyGoal <= 0) {
		return 0;
	}

	const perWeek = new Map<number, number>();
	for (const startedAt of workoutStarts) {
		const week = startOfWeek(startedAt);
		perWeek.set(week, (perWeek.get(week) ?? 0) + 1);
	}

	const metGoal = (week: number) => (perWeek.get(week) ?? 0) >= weeklyGoal;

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
