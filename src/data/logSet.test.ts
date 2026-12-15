import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { db } from "./db";
import { logSet } from "./logSet";

const base = { workoutId: "w1", exerciseId: "bench" };

beforeEach(async () => {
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
});
