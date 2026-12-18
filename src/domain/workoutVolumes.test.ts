import { describe, expect, it } from "vitest";
import type { SetKind } from "./types";
import { workoutVolumes } from "./workoutVolumes";

const workouts = [
	{ id: "a", startedAt: 1000 },
	{ id: "b", startedAt: 2000 },
];

function set(
	workoutId: string,
	weightKg: number,
	reps: number,
	kind: SetKind = "work",
) {
	return { workoutId, weightKg, reps, kind };
}

describe("workoutVolumes", () => {
	it("sums weight times reps for each workout", () => {
		const sets = [set("a", 60, 10), set("a", 80, 5), set("b", 100, 3)];

		expect(workoutVolumes(workouts, sets)).toEqual([
			{ startedAt: 1000, volumeKg: 1000 },
			{ startedAt: 2000, volumeKg: 300 },
		]);
	});

	it("leaves warm-up sets out", () => {
		const sets = [set("a", 20, 15, "warmup"), set("a", 60, 10)];

		expect(workoutVolumes(workouts, sets)[0]).toEqual({
			startedAt: 1000,
			volumeKg: 600,
		});
	});

	it("gives zero to a workout without sets", () => {
		expect(workoutVolumes(workouts, [set("a", 60, 10)])[1]).toEqual({
			startedAt: 2000,
			volumeKg: 0,
		});
	});

	it("ignores sets from workouts that were not asked for", () => {
		const sets = [set("a", 60, 10), set("other", 500, 10)];

		expect(workoutVolumes(workouts, sets)).toEqual([
			{ startedAt: 1000, volumeKg: 600 },
			{ startedAt: 2000, volumeKg: 0 },
		]);
	});
});
