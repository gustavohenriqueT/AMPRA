import { describe, expect, it } from "vitest";
import { normalizeName } from "./exerciseName";
import { draftEntry, nextExercise, workoutExercises } from "./workoutPlan";

const keys = (...names: string[]) =>
	new Set(names.map((name) => normalizeName(name)));

describe("workoutExercises", () => {
	it("orders planned, then done, then added", () => {
		expect(workoutExercises(["Remada"], ["Rosca"], ["Pulldown"])).toEqual([
			"Remada",
			"Rosca",
			"Pulldown",
		]);
	});

	it("ignores repeats that differ only in case or accents", () => {
		expect(
			workoutExercises(
				["Puxada máquina"],
				["puxada maquina"],
				["PUXADA MÁQUINA"],
			),
		).toEqual(["Puxada máquina"]);
	});

	it("skips empty names", () => {
		expect(workoutExercises(["Remada", ""], [], [])).toEqual(["Remada"]);
	});
});

describe("nextExercise", () => {
	const order = ["Remada", "Pulldown", "Rosca"];

	it("returns the next exercise that has no sets yet", () => {
		expect(nextExercise(order, "Remada", keys("Remada"))).toBe("Pulldown");
		expect(nextExercise(order, "Remada", keys("Remada", "Pulldown"))).toBe(
			"Rosca",
		);
	});

	it("wraps around to an earlier exercise that is still pending", () => {
		expect(nextExercise(order, "Rosca", keys("Rosca", "Pulldown"))).toBe(
			"Remada",
		);
	});

	it("returns undefined when nothing is pending", () => {
		expect(
			nextExercise(order, "Rosca", keys("Remada", "Pulldown", "Rosca")),
		).toBeUndefined();
	});
});

describe("draftEntry", () => {
	const previous = [
		{ weightKg: 60, reps: 10 },
		{ weightKg: 60, reps: 9 },
	];

	it("copies the last work set of the workout", () => {
		const done = [
			{ weightKg: 62.5, reps: 10, kind: "work" as const },
			{ weightKg: 65, reps: 8, kind: "work" as const },
		];

		expect(draftEntry(done, previous)).toEqual({ weightKg: 65, reps: 8 });
	});

	it("ignores warm-up sets", () => {
		const done = [{ weightKg: 20, reps: 12, kind: "warmup" as const }];

		expect(draftEntry(done, previous)).toEqual({ weightKg: 60, reps: 10 });
	});

	it("falls back to the first set of the previous session", () => {
		expect(draftEntry([], previous)).toEqual({ weightKg: 60, reps: 10 });
	});

	it("returns undefined with no history at all", () => {
		expect(draftEntry([], [])).toBeUndefined();
	});
});
