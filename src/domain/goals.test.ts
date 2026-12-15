import { describe, expect, it } from "vitest";
import { goalForWeek, isValidWeeklyGoal } from "./goals";

const at = (year: number, month: number, day: number, hour = 12) =>
	new Date(year, month - 1, day, hour).getTime();

describe("goalForWeek", () => {
	const history = [
		{ effectiveFrom: at(2026, 12, 14, 0), weeklyGoal: 5 },
		{ effectiveFrom: at(2026, 11, 2, 0), weeklyGoal: 3 },
	];

	it("devolve 0 sem histórico", () => {
		expect(goalForWeek([], at(2026, 12, 14, 0))).toBe(0);
	});

	it("usa a primeira meta para semanas anteriores a ela", () => {
		expect(goalForWeek(history, at(2026, 10, 5, 0))).toBe(3);
	});

	it("usa a última meta que já estava valendo na semana", () => {
		expect(goalForWeek(history, at(2026, 12, 7, 0))).toBe(3);
		expect(goalForWeek(history, at(2026, 12, 14, 0))).toBe(5);
	});
});

describe("isValidWeeklyGoal", () => {
	it("accepts goals from 1 to 7", () => {
		expect(isValidWeeklyGoal(1)).toBe(true);
		expect(isValidWeeklyGoal(7)).toBe(true);
	});

	it("rejects zero and negative goals", () => {
		expect(isValidWeeklyGoal(0)).toBe(false);
		expect(isValidWeeklyGoal(-2)).toBe(false);
	});

	it("rejects more than 7 workouts a week", () => {
		expect(isValidWeeklyGoal(8)).toBe(false);
	});

	it("rejects fractions and NaN", () => {
		expect(isValidWeeklyGoal(3.5)).toBe(false);
		expect(isValidWeeklyGoal(Number.NaN)).toBe(false);
	});
});
