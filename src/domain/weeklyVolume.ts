import { previousWeek, startOfWeek } from "./weeks";

export type WorkoutVolume = {
	startedAt: number;
	volumeKg: number;
};

export type WeekVolume = {
	weekStart: number;
	volumeKg: number;
};

export type WeekComparison = {
	currentKg: number;
	previousKg: number;
	remainingKg: number;
	progress: number | undefined;
};

export function weeklyVolumes(
	workouts: WorkoutVolume[],
	now: number,
	weeks: number,
): WeekVolume[] {
	const perWeek = new Map<number, number>();
	for (const workout of workouts) {
		const week = startOfWeek(workout.startedAt);
		perWeek.set(week, (perWeek.get(week) ?? 0) + workout.volumeKg);
	}

	const result: WeekVolume[] = [];
	let week = startOfWeek(now);
	for (let i = 0; i < weeks; i += 1) {
		result.unshift({ weekStart: week, volumeKg: perWeek.get(week) ?? 0 });
		week = previousWeek(week);
	}
	return result;
}

export function compareWeeks(
	workouts: WorkoutVolume[],
	now: number,
): WeekComparison {
	const [previous, current] = weeklyVolumes(workouts, now, 2);
	const previousKg = previous?.volumeKg ?? 0;
	const currentKg = current?.volumeKg ?? 0;

	return {
		currentKg,
		previousKg,
		remainingKg: Math.max(previousKg - currentKg, 0),
		progress: previousKg > 0 ? currentKg / previousKg : undefined,
	};
}
