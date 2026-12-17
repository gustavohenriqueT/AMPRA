import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { MAX_REPS, MAX_WEIGHT_KG } from "../domain/setLimits";
import { db } from "./db";
import { logSet, logSetByName } from "./logSet";

const base = { workoutId: "w1", exerciseId: "bench" };

beforeEach(async () => {
	await db.exercises.clear();
	await db.sets.clear();
	await db.records.clear();
});

describe("logSet", () => {
	it("saves the first set as a baseline, not a PR", async () => {
		const result = await logSet({ ...base, weightKg: 60, reps: 10 });

		expect(result.isPR).toBe(false);
		expect(await db.records.count()).toBe(1);
	});

	it("flags a heavier set as a PR and records it", async () => {
		await logSet({ ...base, weightKg: 60, reps: 10 });

		const result = await logSet({ ...base, weightKg: 70, reps: 10 });

		expect(result.isPR).toBe(true);
		expect(result.set.isPR).toBe(true);
		expect(await db.records.count()).toBe(2);
	});

	it("does not flag a lighter set and keeps records unchanged", async () => {
		await logSet({ ...base, weightKg: 70, reps: 10 });

		const result = await logSet({ ...base, weightKg: 60, reps: 10 });

		expect(result.isPR).toBe(false);
		expect(await db.records.count()).toBe(1);
	});

	it("rejects a set with zero reps", async () => {
		await expect(logSet({ ...base, weightKg: 60, reps: 0 })).rejects.toThrow();
	});

	it("rejects a set with a non-numeric weight", async () => {
		const input = { ...base, weightKg: Number.NaN, reps: 8 };

		await expect(logSet(input)).rejects.toThrow();
	});

	it("defaults to a work set", async () => {
		const result = await logSet({ ...base, weightKg: 60, reps: 10 });

		expect(result.set.kind).toBe("work");
	});

	it("never flags a warm-up as a PR and creates no record", async () => {
		const input = { ...base, weightKg: 20, reps: 10, kind: "warmup" } as const;
		const result = await logSet(input);

		expect(result.isPR).toBe(false);
		expect(result.set.kind).toBe("warmup");
		expect(await db.records.count()).toBe(0);
	});

	it("does not let a warm-up become the PR baseline", async () => {
		const warmup = { ...base, weightKg: 20, reps: 10, kind: "warmup" } as const;

		await logSet(warmup);

		const result = await logSet({ ...base, weightKg: 60, reps: 10 });

		expect(result.isPR).toBe(false);
		expect(await db.records.count()).toBe(1);
	});
	it("rejects reps above the limit and saves nothing", async () => {
		const input = { ...base, weightKg: 70, reps: MAX_REPS + 1 };

		await expect(logSet(input)).rejects.toThrow();
		expect(await db.sets.count()).toBe(0);
	});

	it("rejects fractional reps", async () => {
		const input = { ...base, weightKg: 70, reps: 10.5 };

		await expect(logSet(input)).rejects.toThrow();
	});

	it("rejects an impossible load even for a warm-up", async () => {
		const input = {
			...base,
			weightKg: MAX_WEIGHT_KG + 1,
			reps: 10,
			kind: "warmup",
		} as const;

		await expect(logSet(input)).rejects.toThrow();
		expect(await db.sets.count()).toBe(0);
	});

	it("stores the RIR when informed", async () => {
		const result = await logSet({ ...base, weightKg: 60, reps: 10, rir: 2 });

		expect(result.set.rir).toBe(2);
	});

	it("rejects an invalid RIR and saves nothing", async () => {
		const input = { ...base, weightKg: 60, reps: 10, rir: 5 };

		await expect(logSet(input)).rejects.toThrow();
		expect(await db.sets.count()).toBe(0);
	});
});

function logByName(exerciseName: string) {
	return logSetByName({
		workoutId: "w1",
		exerciseName,
		weightKg: 30,
		reps: 10,
	});
}

describe("logSetByName", () => {
	it("creates a custom exercise for an unknown name", async () => {
		await logByName("Supino Reto (Halteres)");

		const exercises = await db.exercises.toArray();

		expect(exercises).toHaveLength(1);
		expect(exercises[0]).toMatchObject({
			name: "Supino Reto (Halteres)",
			isCustom: true,
		});
	});

	it("reuses the exercise when the name differs in case and spaces", async () => {
		await logByName("Supino Reto");
		await logByName("  supino   reto ");

		const sets = await db.sets.toArray();

		expect(await db.exercises.count()).toBe(1);
		expect(sets[0].exerciseId).toBe(sets[1].exerciseId);
	});

	it("creates nothing when the set is invalid", async () => {
		const input = {
			workoutId: "w1",
			exerciseName: "Remada Nova",
			weightKg: 0,
			reps: 10,
		};

		await expect(logSetByName(input)).rejects.toThrow();
		expect(await db.exercises.count()).toBe(0);
	});
});
