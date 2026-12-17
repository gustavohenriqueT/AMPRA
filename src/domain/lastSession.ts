import { oneRepMax } from "./oneRepMax";
import type { SetKind } from "./types";
import { workingSets } from "./workingSets";

export type HistorySet = {
	workoutId: string;
	exerciseId: string;
	weightKg: number;
	reps: number;
	kind: SetKind;
	doneAt: number;
};

export type LastSession = {
	doneAt: number;
	topWeightKg: number;
	topReps: number;
	setCount: number;
};

export function lastSession(
	sets: HistorySet[],
	exerciseId: string,
	currentWorkoutId: string,
): LastSession | undefined {
	const past = workingSets(sets).filter(
		(set) =>
			set.exerciseId === exerciseId && set.workoutId !== currentWorkoutId,
	);
	const [latest] = [...past].sort((a, b) => b.doneAt - a.doneAt);

	if (!latest) {
		return undefined;
	}

	const session = past.filter((set) => set.workoutId === latest.workoutId);
	const top = session.reduce((best, set) =>
		oneRepMax(set.weightKg, set.reps) > oneRepMax(best.weightKg, best.reps)
			? set
			: best,
	);

	return {
		doneAt: latest.doneAt,
		topWeightKg: top.weightKg,
		topReps: top.reps,
		setCount: session.length,
	};
}
