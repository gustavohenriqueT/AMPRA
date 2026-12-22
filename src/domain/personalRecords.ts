import { oneRepMax } from "./oneRepMax";
import type { SetKind } from "./types";

export type RecordSet = {
	workoutId: string;
	exerciseId: string;
	weightKg: number;
	reps: number;
	doneAt: number;
	isPR: boolean;
	kind?: SetKind;
};

export type PersonalRecord = {
	exerciseId: string;
	weightKg: number;
	reps: number;
	doneAt: number;
};

function score(set: RecordSet): number {
	return oneRepMax(set.weightKg, set.reps);
}

export function personalRecords(sets: RecordSet[]): PersonalRecord[] {
	const best = new Map<string, RecordSet>();

	for (const set of sets) {
		if (!set.isPR || set.kind === "warmup") {
			continue;
		}

		const key = `${set.workoutId}:${set.exerciseId}`;
		const current = best.get(key);

		if (!current || score(set) > score(current)) {
			best.set(key, set);
		}
	}

	return [...best.values()]
		.sort((a, b) => b.doneAt - a.doneAt)
		.map(({ exerciseId, weightKg, reps, doneAt }) => ({
			exerciseId,
			weightKg,
			reps,
			doneAt,
		}));
}
