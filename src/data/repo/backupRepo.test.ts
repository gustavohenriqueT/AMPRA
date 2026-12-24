import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { type BackupTables, createBackup } from "../backup";
import { db } from "../db";
import type { Goal, Workout, WorkoutSet } from "../types";
import { exportBackup, restoreBackup } from "./backupRepo";

const NOW = 1700000000000;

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

function makeGoal(overrides: Partial<Goal> = {}): Goal {
	return {
		id: "g1",
		effectiveFrom: 0,
		weeklyGoal: 3,
		updatedAt: 0,
		...overrides,
	};
}

function emptyTables(): BackupTables {
	return {
		workouts: [],
		exercises: [],
		sets: [],
		records: [],
		unlocked: [],
		goals: [],
		routineDays: [],
	};
}

async function seed() {
	await db.workouts.add(makeWorkout());
	await db.sets.add(makeSet());
	await db.goals.add(makeGoal());
}

describe("backupRepo", () => {
	beforeEach(async () => {
		await Promise.all(db.tables.map((table) => table.clear()));
	});

	it("exporta um banco vazio com todas as tabelas vazias", async () => {
		const backup = await exportBackup(NOW);

		expect(backup.exportedAt).toBe(NOW);
		expect(Object.values(backup.tables).flat()).toEqual([]);
	});

	it("exporta o que está no banco", async () => {
		await seed();

		const { tables } = await exportBackup(NOW);

		expect(tables.workouts).toEqual([makeWorkout()]);
		expect(tables.sets).toEqual([makeSet()]);
		expect(tables.goals).toEqual([makeGoal()]);
	});

	it("restaura o banco igual ao que foi exportado", async () => {
		await seed();
		const first = await exportBackup(NOW);

		await Promise.all(db.tables.map((table) => table.clear()));
		await restoreBackup(first);

		const second = await exportBackup(NOW);

		expect(second.tables).toEqual(first.tables);
		expect(second.tables.workouts).toHaveLength(1);
	});

	it("substitui os dados que já existiam", async () => {
		await seed();
		const backup = createBackup(
			{ ...emptyTables(), workouts: [makeWorkout({ id: "w-new" })] },
			NOW,
		);

		await restoreBackup(backup);

		const ids = (await db.workouts.toArray()).map((workout) => workout.id);

		expect(ids).toEqual(["w-new"]);
		expect(await db.sets.count()).toBe(0);
	});

	it("não mexe no banco se a restauração falhar", async () => {
		await seed();
		const broken = createBackup(
			{
				...emptyTables(),
				workouts: [makeWorkout({ id: "dup" }), makeWorkout({ id: "dup" })],
			},
			NOW,
		);

		await expect(restoreBackup(broken)).rejects.toThrow();

		const ids = (await db.workouts.toArray()).map((workout) => workout.id);

		expect(ids).toEqual(["w1"]);
		expect(await db.sets.count()).toBe(1);
	});
});
