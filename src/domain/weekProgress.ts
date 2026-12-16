import { startOfWeek } from "./weeks";

const DAYS_IN_WEEK = 7;

export type WeekProgress = {
	days: boolean[];
	count: number;
	todayIndex: number;
};

function dayIndex(timestamp: number): number {
	return (new Date(timestamp).getDay() + 6) % DAYS_IN_WEEK;
}

export function weekProgress(
	workoutStarts: number[],
	now: number,
): WeekProgress {
	const weekStart = startOfWeek(now);
	const thisWeek = workoutStarts.filter(
		(start) => startOfWeek(start) === weekStart,
	);
	const days = Array.from({ length: DAYS_IN_WEEK }, () => false);

	for (const start of thisWeek) {
		days[dayIndex(start)] = true;
	}

	return { days, count: thisWeek.length, todayIndex: dayIndex(now) };
}
