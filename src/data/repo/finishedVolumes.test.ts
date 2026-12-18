import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import type { SetKind } from "../../domain/types";
import { db } from "../db";
import {
	addSet,
	finishWorkout,
	listFinishedWorkoutVolumes,
	startWorkout,
} from "./workoutRepo";

beforeEach(async () => {
	await Promise.all(db.tables.map((table) => table.clear()));
});

async function register(
	workoutId: string,
	weightKg: number,
	reps: number,
	kind: SetKind = "work",
) {
	await addSet({
		workoutId,
		exerciseId: "exercise",
		weightKg,
		reps,
		isPR: false,
		kind,
	});
}

describe("listFinishedWorkoutVolumes", () => {
	it("returns the working volume of each finished workout", async () => {
		const workout = await startWorkout("Peito");

		await register(workout.id, 20, 15, "warmup");
		await register(workout.id, 60, 10);
		await register(workout.id, 80, 5);
		await finishWorkout(workout.id);

		expect(await listFinishedWorkoutVolumes()).toEqual([
			{ startedAt: workout.startedAt, volumeKg: 1000 },
		]);
	});

	it("ignores a workout that is still in progress", async () => {
		const workout = await startWorkout("Em andamento");

		await register(workout.id, 60, 10);

		expect(await listFinishedWorkoutVolumes()).toEqual([]);
	});
});
