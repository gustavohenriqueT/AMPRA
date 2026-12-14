import { describe, expect, it } from "vitest";
import { goalForWeek } from "./goals";
import { currentStreak } from "./streak";

const at = (year: number, month: number, day: number, hour = 12) =>
	new Date(year, month - 1, day, hour).getTime();

const now = at(2026, 12, 16);
const goal = () => 2;

describe("currentStreak", () => {
	it("é 0 sem treinos", () => {
		expect(currentStreak([], goal, now)).toBe(0);
	});

	it("é 0 quando a meta semanal é inválida", () => {
		expect(currentStreak([at(2026, 12, 14)], () => 0, now)).toBe(0);
	});

	it("conta a semana atual quando ela já bateu a meta", () => {
		const workouts = [
			at(2026, 12, 14),
			at(2026, 12, 15),
			at(2026, 12, 8),
			at(2026, 12, 10),
		];
		expect(currentStreak(workouts, goal, now)).toBe(2);
	});

	it("não quebra a streak enquanto a semana atual está em andamento", () => {
		const workouts = [
			at(2026, 12, 15),
			at(2026, 12, 8),
			at(2026, 12, 10),
			at(2026, 12, 1),
			at(2026, 12, 3),
		];
		expect(currentStreak(workouts, goal, now)).toBe(2);
	});

	it("para na primeira semana que não bateu a meta", () => {
		const workouts = [
			at(2026, 12, 8),
			at(2026, 12, 10),
			at(2026, 12, 1),
			at(2026, 11, 24),
			at(2026, 11, 26),
		];
		expect(currentStreak(workouts, goal, now)).toBe(1);
	});

	it("avalia cada semana com a meta que valia nela", () => {
		const history = [
			{ effectiveFrom: at(2026, 11, 2, 0), weeklyGoal: 2 },
			{ effectiveFrom: at(2026, 12, 14, 0), weeklyGoal: 7 },
		];
		const workouts = [
			at(2026, 12, 14),
			at(2026, 12, 8),
			at(2026, 12, 10),
			at(2026, 12, 1),
			at(2026, 12, 3),
		];
		const streak = currentStreak(
			workouts,
			(week) => goalForWeek(history, week),
			now,
		);
		expect(streak).toBe(2);
	});
});
