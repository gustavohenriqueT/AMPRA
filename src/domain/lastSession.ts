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
	sets: { weightKg: number; reps: number }[];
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

	const session = past
		.filter((set) => set.workoutId === latest.workoutId)
		.sort((a, b) => a.doneAt - b.doneAt);

	return {
		doneAt: latest.doneAt,
		sets: session.map(({ weightKg, reps }) => ({ weightKg, reps })),
	};
}
