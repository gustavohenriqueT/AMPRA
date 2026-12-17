import { oneRepMax } from "../domain/oneRepMax";
import { isPersonalRecord } from "../domain/records";
import { isValidReps, isValidRir, isValidWeight } from "../domain/setLimits";
import type { SetKind } from "../domain/types";
import { db } from "./db";
import { findOrCreateExercise } from "./repo/exerciseRepo";
import { addSet, type NewSet } from "./repo/workoutRepo";
import type { WorkoutSet } from "./types";

type LogSetInput = Omit<NewSet, "isPR" | "kind"> & { kind?: SetKind };

type LogSetByNameInput = Omit<LogSetInput, "exerciseId"> & {
	exerciseName: string;
};

export type LogSetResult = {
	set: WorkoutSet;
	isPR: boolean;
};

async function bestOneRepMax(exerciseId: string): Promise<number | undefined> {
	const records = await db.records
		.where("exerciseId")
		.equals(exerciseId)
		.toArray();

	if (records.length === 0) {
		return undefined;
	}

	return Math.max(...records.map((record) => record.oneRepMax));
}

function estimateOrThrow(weightKg: number, reps: number): number {
	const estimate = oneRepMax(weightKg, reps);

	if (!Number.isFinite(estimate) || estimate <= 0) {
		throw new Error("Weight and reps must be greater than zero");
	}

	return estimate;
}

export async function logSet(input: LogSetInput): Promise<LogSetResult> {
	if (!isValidWeight(input.weightKg)) {
		throw new Error("Invalid weight");
	}

	if (!isValidReps(input.reps)) {
		throw new Error("Invalid reps");
	}

	if (input.rir !== undefined && !isValidRir(input.rir)) {
		throw new Error("Invalid RIR");
	}

	const kind = input.kind ?? "work";
	const estimate = estimateOrThrow(input.weightKg, input.reps);

	if (kind === "warmup") {
		const set = await addSet({ ...input, kind, isPR: false });

		return { set, isPR: false };
	}

	return db.transaction("rw", db.sets, db.records, async () => {
		const best = await bestOneRepMax(input.exerciseId);
		const isPR = isPersonalRecord(input, best);
		const set = await addSet({ ...input, kind, isPR });

		if (best === undefined || isPR) {
			await db.records.add({
				id: crypto.randomUUID(),
				exerciseId: set.exerciseId,
				setId: set.id,
				weightKg: set.weightKg,
				reps: set.reps,
				oneRepMax: estimate,
				achievedAt: set.doneAt,
			});
		}

		return { set, isPR };
	});
}

export async function logSetByName(
	input: LogSetByNameInput,
): Promise<LogSetResult> {
	estimateOrThrow(input.weightKg, input.reps);

	return db.transaction("rw", db.exercises, db.sets, db.records, async () => {
		const exercise = await findOrCreateExercise(input.exerciseName);

		return logSet({
			workoutId: input.workoutId,
			exerciseId: exercise.id,
			weightKg: input.weightKg,
			reps: input.reps,
			kind: input.kind,
			rir: input.rir,
		});
	});
}
