import { describe, expect, it } from "vitest";
import { personalRecords, type RecordSet } from "./personalRecords";

function recordSet(overrides: Partial<RecordSet> = {}): RecordSet {
	return {
		workoutId: "w1",
		exerciseId: "e1",
		weightKg: 60,
		reps: 8,
		doneAt: 1000,
		isPR: true,
		kind: "work",
		...overrides,
	};
}

describe("personalRecords", () => {
	it("devolve lista vazia sem séries", () => {
		expect(personalRecords([])).toEqual([]);
	});

	it("ignora séries que não são PR", () => {
		expect(personalRecords([recordSet({ isPR: false })])).toEqual([]);
	});

	it("ignora aquecimentos", () => {
		expect(personalRecords([recordSet({ kind: "warmup" })])).toEqual([]);
	});

	it("guarda só o melhor PR do exercício em cada treino", () => {
		const sets = [
			recordSet({ weightKg: 60, doneAt: 1000 }),
			recordSet({ weightKg: 65, doneAt: 2000 }),
		];

		expect(personalRecords(sets)).toEqual([
			{ exerciseId: "e1", weightKg: 65, reps: 8, doneAt: 2000 },
		]);
	});

	it("conta o mesmo exercício em treinos diferentes", () => {
		const sets = [
			recordSet({ workoutId: "w1", doneAt: 1000 }),
			recordSet({ workoutId: "w2", doneAt: 2000 }),
		];

		expect(personalRecords(sets)).toHaveLength(2);
	});

	it("ordena do mais recente para o mais antigo", () => {
		const sets = [
			recordSet({ workoutId: "w1", exerciseId: "e1", doneAt: 1000 }),
			recordSet({ workoutId: "w2", exerciseId: "e2", doneAt: 3000 }),
			recordSet({ workoutId: "w3", exerciseId: "e3", doneAt: 2000 }),
		];

		const dates = personalRecords(sets).map((record) => record.doneAt);

		expect(dates).toEqual([3000, 2000, 1000]);
	});
});
