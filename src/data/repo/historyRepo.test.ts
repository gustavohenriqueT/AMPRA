import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { db } from "../db";
import type { Workout, WorkoutSet } from "../types";
import { listWorkoutHistory } from "./historyRepo";

function makeWorkout(overrides: Partial<Workout> = {}): Workout {
	return {
		id: "w1",
		title: "Costas",
		startedAt: 1000,
		endedAt: 61000,
		updatedAt: 61000,
		...overrides,
	};
}

function makeSet(overrides: Partial<WorkoutSet> = {}): WorkoutSet {
	return {
		id: "s1",
		workoutId: "w1",
		exerciseId: "e1",
		order: 1,
		weightKg: 60,
		reps: 10,
		doneAt: 2000,
		isPR: false,
		updatedAt: 2000,
		kind: "work",
		...overrides,
	};
}

describe("listWorkoutHistory", () => {
	beforeEach(async () => {
		await Promise.all(db.tables.map((table) => table.clear()));
	});

	it("devolve lista vazia sem treinos", async () => {
		expect(await listWorkoutHistory()).toEqual([]);
	});

	it("traz só treinos terminados, sem contar aquecimento", async () => {
		await db.workouts.bulkAdd([
			makeWorkout(),
			makeWorkout({ id: "w2", endedAt: undefined }),
		]);
		await db.sets.bulkAdd([
			makeSet({ id: "s1" }),
			makeSet({ id: "s2", kind: "warmup" }),
			makeSet({ id: "s3", workoutId: "w2" }),
		]);

		expect(await listWorkoutHistory()).toEqual([
			{
				id: "w1",
				title: "Costas",
				startedAt: 1000,
				durationMs: 60000,
				volumeKg: 600,
				setCount: 1,
				exerciseCount: 1,
			},
		]);
	});

	it("ordena do mais recente para o mais antigo", async () => {
		await db.workouts.bulkAdd([
			makeWorkout({ id: "w1", startedAt: 1000, endedAt: 2000 }),
			makeWorkout({ id: "w2", startedAt: 5000, endedAt: 6000 }),
		]);

		const ids = (await listWorkoutHistory()).map((item) => item.id);

		expect(ids).toEqual(["w2", "w1"]);
	});
});
