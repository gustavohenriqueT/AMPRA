import { describe, expect, it } from "vitest";
import { bestStreak, currentStreak } from "./streak";

const GOAL_TWO = () => 2;
const NOW = new Date(2026, 11, 22, 12).getTime();
const MONDAY_DEC_7 = new Date(2026, 11, 7).getTime();

function workouts(month: number, day: number, count: number): number[] {
	return Array.from({ length: count }, (_, index) =>
		new Date(2026, month - 1, day, 8 + index).getTime(),
	);
}

describe("bestStreak", () => {
	it("é zero sem treinos", () => {
		expect(bestStreak([], GOAL_TWO, NOW)).toBe(0);
	});

	it("é zero quando nenhuma semana bateu a meta", () => {
		expect(bestStreak(workouts(12, 7, 1), GOAL_TWO, NOW)).toBe(0);
	});

	it("conta uma semana que bateu a meta", () => {
		expect(bestStreak(workouts(12, 14, 2), GOAL_TWO, NOW)).toBe(1);
	});

	it("conta semanas seguidas", () => {
		const starts = [...workouts(12, 7, 2), ...workouts(12, 14, 2)];

		expect(bestStreak(starts, GOAL_TWO, NOW)).toBe(2);
	});

	it("guarda uma sequência antiga maior que a atual", () => {
		const starts = [
			...workouts(11, 2, 2),
			...workouts(11, 9, 2),
			...workouts(11, 16, 2),
			...workouts(12, 14, 2),
		];

		expect(bestStreak(starts, GOAL_TWO, NOW)).toBe(3);
		expect(currentStreak(starts, GOAL_TWO, NOW)).toBe(1);
	});

	it("inclui a semana atual quando ela já bateu a meta", () => {
		const starts = [...workouts(12, 14, 2), ...workouts(12, 21, 2)];

		expect(bestStreak(starts, GOAL_TWO, NOW)).toBe(2);
	});

	it("usa a meta que valia em cada semana", () => {
		const goal = (weekStart: number) => (weekStart >= MONDAY_DEC_7 ? 3 : 1);
		const starts = [
			...workouts(11, 23, 1),
			...workouts(11, 30, 1),
			...workouts(12, 7, 2),
		];

		expect(bestStreak(starts, goal, NOW)).toBe(2);
	});
});
