import { describe, expect, it } from "vitest";
import { type SummarySet, summarizeWorkout } from "./summary";

const at = { startedAt: 0, endedAt: 3_600_000 };

const sets: SummarySet[] = [
	{ exerciseId: "bench", weightKg: 60, reps: 10, isPR: false, kind: "work" },
	{ exerciseId: "bench", weightKg: 70, reps: 10, isPR: true, kind: "work" },
	{ exerciseId: "bench", weightKg: 75, reps: 10, isPR: true, kind: "work" },
	{ exerciseId: "squat", weightKg: 100, reps: 5, isPR: false, kind: "work" },
];

describe("summarizeWorkout", () => {
	it("summarizes an empty workout", () => {
		const summary = summarizeWorkout({ ...at, sets: [] });

		expect(summary).toEqual({
			durationMs: 3_600_000,
			volumeKg: 0,
			setCount: 0,
			exerciseCount: 0,
			prs: [],
		});
	});

	it("computes duration, volume and counts", () => {
		const summary = summarizeWorkout({ ...at, sets });

		expect(summary).toMatchObject({
			durationMs: 3_600_000,
			volumeKg: 2550,
			setCount: 4,
			exerciseCount: 2,
		});
	});

	it("keeps only the best PR of each exercise", () => {
		const { prs } = summarizeWorkout({ ...at, sets });

		expect(prs).toHaveLength(1);
		expect(prs[0]).toMatchObject({
			exerciseId: "bench",
			weightKg: 75,
			reps: 10,
		});
		expect(prs[0].oneRepMax).toBeCloseTo(100);
	});

	it("returns no highlights when nothing was a PR", () => {
		const plain = sets.map((set) => ({ ...set, isPR: false }));

		expect(summarizeWorkout({ ...at, sets: plain }).prs).toEqual([]);
	});

	it("ignores warm-up sets in every number", () => {
		const warmup: SummarySet = {
			exerciseId: "row",
			weightKg: 20,
			reps: 15,
			isPR: false,
			kind: "warmup",
		};
		const summary = summarizeWorkout({ ...at, sets: [warmup, ...sets] });

		expect(summary).toMatchObject({
			volumeKg: 2550,
			setCount: 4,
			exerciseCount: 2,
		});
	});
});
