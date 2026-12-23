import type { SetKind } from "./types";
import { totalVolume } from "./volume";
import { workingSets } from "./workingSets";

export type HistoryWorkout = {
	id: string;
	title: string;
	startedAt: number;
	endedAt?: number;
};

export type HistorySet = {
	workoutId: string;
	exerciseId: string;
	weightKg: number;
	reps: number;
	kind: SetKind;
};

export type HistoryItem = {
	id: string;
	title: string;
	startedAt: number;
	durationMs: number;
	volumeKg: number;
	setCount: number;
	exerciseCount: number;
};

export function workoutHistory(
	workouts: HistoryWorkout[],
	sets: HistorySet[],
): HistoryItem[] {
	const byWorkout = new Map<string, HistorySet[]>();

	for (const workoutSet of workingSets(sets)) {
		const list = byWorkout.get(workoutSet.workoutId) ?? [];

		list.push(workoutSet);
		byWorkout.set(workoutSet.workoutId, list);
	}

	const items: HistoryItem[] = [];

	for (const workout of workouts) {
		if (workout.endedAt === undefined) {
			continue;
		}

		const done = byWorkout.get(workout.id) ?? [];

		items.push({
			id: workout.id,
			title: workout.title,
			startedAt: workout.startedAt,
			durationMs: workout.endedAt - workout.startedAt,
			volumeKg: totalVolume(done),
			setCount: done.length,
			exerciseCount: new Set(done.map((item) => item.exerciseId)).size,
		});
	}

	return items.sort((a, b) => b.startedAt - a.startedAt);
}
