import { describe, expect, it } from "vitest";
import {
	type HistorySet,
	type HistoryWorkout,
	workoutHistory,
} from "./workoutHistory";

function makeWorkout(overrides: Partial<HistoryWorkout> = {}): HistoryWorkout {
	return {
		id: "w1",
		title: "Costas",
		startedAt: 1000,
		endedAt: 61000,
		...overrides,
	};
}

function makeSet(overrides: Partial<HistorySet> = {}): HistorySet {
	return {
		workoutId: "w1",
		exerciseId: "e1",
		weightKg: 60,
		reps: 10,
		kind: "work",
		...overrides,
	};
}

describe("workoutHistory", () => {
	it("devolve lista vazia sem treinos", () => {
		expect(workoutHistory([], [])).toEqual([]);
	});

	it("ignora treinos que ainda não terminaram", () => {
		const workouts = [makeWorkout({ endedAt: undefined })];

		expect(workoutHistory(workouts, [])).toEqual([]);
	});

	it("calcula duração, volume, séries e exercícios sem os aquecimentos", () => {
		const sets = [
			makeSet(),
			makeSet({ reps: 8 }),
			makeSet({ exerciseId: "e2", weightKg: 20 }),
			makeSet({ exerciseId: "e3", weightKg: 20, kind: "warmup" }),
		];

		expect(workoutHistory([makeWorkout()], sets)).toEqual([
			{
				id: "w1",
				title: "Costas",
				startedAt: 1000,
				durationMs: 60000,
				volumeKg: 1280,
				setCount: 3,
				exerciseCount: 2,
			},
		]);
	});

	it("mostra zeros num treino terminado sem séries", () => {
		const [item] = workoutHistory([makeWorkout()], []);

		expect(item).toMatchObject({ volumeKg: 0, setCount: 0, exerciseCount: 0 });
	});

	it("não mistura as séries de treinos diferentes", () => {
		const workouts = [
			makeWorkout({ id: "w1", startedAt: 1000, endedAt: 2000 }),
			makeWorkout({ id: "w2", startedAt: 3000, endedAt: 4000 }),
		];
		const sets = [makeSet({ workoutId: "w1" }), makeSet({ workoutId: "w2" })];

		const counts = workoutHistory(workouts, sets).map((item) => item.setCount);

		expect(counts).toEqual([1, 1]);
	});

	it("ordena do treino mais recente para o mais antigo", () => {
		const workouts = [
			makeWorkout({ id: "w1", startedAt: 1000, endedAt: 2000 }),
			makeWorkout({ id: "w2", startedAt: 3000, endedAt: 4000 }),
			makeWorkout({ id: "w3", startedAt: 2000, endedAt: 3000 }),
		];

		const ids = workoutHistory(workouts, []).map((item) => item.id);

		expect(ids).toEqual(["w2", "w3", "w1"]);
	});
});
