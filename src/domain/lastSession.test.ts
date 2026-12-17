import { describe, expect, it } from "vitest";
import { type HistorySet, lastSession } from "./lastSession";

const make = (overrides: Partial<HistorySet>): HistorySet => ({
	workoutId: "w1",
	exerciseId: "bench",
	weightKg: 60,
	reps: 10,
	kind: "work",
	doneAt: 100,
	...overrides,
});

describe("lastSession", () => {
	it("returns undefined when the exercise was never done", () => {
		expect(lastSession([], "bench", "now")).toBeUndefined();
	});

	it("ignores the workout in progress", () => {
		const sets = [make({ workoutId: "now" })];

		expect(lastSession(sets, "bench", "now")).toBeUndefined();
	});

	it("ignores warm-up sets and other exercises", () => {
		const sets = [make({ kind: "warmup" }), make({ exerciseId: "squat" })];

		expect(lastSession(sets, "bench", "now")).toBeUndefined();
	});

	it("reports the top set and size of the most recent workout", () => {
		const sets = [
			make({ workoutId: "old", weightKg: 90, reps: 10, doneAt: 100 }),
			make({ workoutId: "recent", weightKg: 40, reps: 10, doneAt: 200 }),
			make({ workoutId: "recent", weightKg: 70, reps: 8, doneAt: 210 }),
			make({ workoutId: "recent", weightKg: 50, reps: 10, doneAt: 220 }),
		];

		expect(lastSession(sets, "bench", "now")).toEqual({
			doneAt: 220,
			topWeightKg: 70,
			topReps: 8,
			setCount: 3,
		});
	});
});
