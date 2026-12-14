import { describe, expect, it } from "vitest";
import { goalForWeek } from "./goals";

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
