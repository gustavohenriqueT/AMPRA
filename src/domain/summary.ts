import { oneRepMax } from "./oneRepMax";
import { elapsedMs } from "./timer";
import type { SetKind } from "./types";
import { totalVolume } from "./volume";
import { workingSets } from "./workingSets";

export type SummarySet = {
	exerciseId: string;
	weightKg: number;
	reps: number;
	isPR: boolean;
	kind: SetKind;
};
export type PRHighlight = {
	exerciseId: string;
	weightKg: number;
	reps: number;
	oneRepMax: number;
};

export type WorkoutSummary = {
	durationMs: number;
	volumeKg: number;
	setCount: number;
	exerciseCount: number;
	prs: PRHighlight[];
};

type SummaryInput = {
	startedAt: number;
	endedAt: number;
	sets: SummarySet[];
};

function bestPRs(sets: SummarySet[]): PRHighlight[] {
	const best = new Map<string, PRHighlight>();

	for (const set of sets) {
		if (set.isPR) {
			const estimate = oneRepMax(set.weightKg, set.reps);
			const current = best.get(set.exerciseId);

			if (!current || estimate > current.oneRepMax) {
				best.set(set.exerciseId, {
					exerciseId: set.exerciseId,
					weightKg: set.weightKg,
					reps: set.reps,
					oneRepMax: estimate,
				});
			}
		}
	}

	return [...best.values()];
}

export function summarizeWorkout(input: SummaryInput): WorkoutSummary {
	const { startedAt, endedAt } = input;
	const sets = workingSets(input.sets);

	return {
		durationMs: elapsedMs(startedAt, endedAt),
		volumeKg: totalVolume(sets),
		setCount: sets.length,
		exerciseCount: new Set(sets.map((set) => set.exerciseId)).size,
		prs: bestPRs(sets),
	};
}
