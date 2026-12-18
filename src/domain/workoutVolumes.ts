import type { SetKind } from "./types";
import { totalVolume } from "./volume";
import type { WorkoutVolume } from "./weeklyVolume";
import { workingSets } from "./workingSets";

type VolumeSet = {
	workoutId: string;
	weightKg: number;
	reps: number;
	kind: SetKind;
};

export function workoutVolumes(
	workouts: { id: string; startedAt: number }[],
	sets: VolumeSet[],
): WorkoutVolume[] {
	const byWorkout = new Map<string, VolumeSet[]>();

	for (const workoutSet of workingSets(sets)) {
		const list = byWorkout.get(workoutSet.workoutId) ?? [];

		list.push(workoutSet);
		byWorkout.set(workoutSet.workoutId, list);
	}

	return workouts.map((workout) => ({
		startedAt: workout.startedAt,
		volumeKg: totalVolume(byWorkout.get(workout.id) ?? []),
	}));
}
