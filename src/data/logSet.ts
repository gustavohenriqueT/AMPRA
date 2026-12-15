import { oneRepMax } from "../domain/oneRepMax";
import { isPersonalRecord } from "../domain/records";
import { db } from "./db";
import { addSet, type NewSet } from "./repo/workoutRepo";
import type { WorkoutSet } from "./types";

type LogSetInput = Omit<NewSet, "isPR">;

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

export async function logSet(input: LogSetInput): Promise<LogSetResult> {
	const estimate = oneRepMax(input.weightKg, input.reps);

	if (estimate <= 0) {
		throw new Error("Weight and reps must be greater than zero");
	}

	return db.transaction("rw", db.sets, db.records, async () => {
		const best = await bestOneRepMax(input.exerciseId);
		const isPR = isPersonalRecord(input, best);
		const set = await addSet({ ...input, isPR });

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
