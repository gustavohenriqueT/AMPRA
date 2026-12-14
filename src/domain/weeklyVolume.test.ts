import { describe, expect, it } from "vitest";
import { compareWeeks, weeklyVolumes } from "./weeklyVolume";

const at = (year: number, month: number, day: number, hour = 12) =>
	new Date(year, month - 1, day, hour).getTime();

const now = at(2026, 12, 16);

describe("weeklyVolumes", () => {
	it("devolve da semana mais antiga para a atual, com zero nas vazias", () => {
		const workouts = [
			{ startedAt: at(2026, 12, 8), volumeKg: 1000 },
			{ startedAt: at(2026, 12, 9), volumeKg: 500 },
			{ startedAt: at(2026, 11, 24), volumeKg: 2000 },
		];
		expect(weeklyVolumes(workouts, now, 3)).toEqual([
			{ weekStart: at(2026, 11, 30, 0), volumeKg: 0 },
			{ weekStart: at(2026, 12, 7, 0), volumeKg: 1500 },
			{ weekStart: at(2026, 12, 14, 0), volumeKg: 0 },
		]);
	});
});

describe("compareWeeks", () => {
	it("compara a semana atual com a passada", () => {
		const workouts = [
			{ startedAt: at(2026, 12, 14), volumeKg: 8100 },
			{ startedAt: at(2026, 12, 8), volumeKg: 12400 },
		];
		const result = compareWeeks(workouts, now);
		expect(result.currentKg).toBe(8100);
		expect(result.previousKg).toBe(12400);
		expect(result.remainingKg).toBe(4300);
		expect(result.progress).toBeCloseTo(0.653, 3);
	});

	it("não deixa o que falta ficar negativo quando já passou", () => {
		const workouts = [
			{ startedAt: at(2026, 12, 14), volumeKg: 13000 },
			{ startedAt: at(2026, 12, 8), volumeKg: 12400 },
		];
		const result = compareWeeks(workouts, now);
		expect(result.remainingKg).toBe(0);
		expect(result.progress).toBeGreaterThan(1);
	});

	it("não tem progresso quando a semana passada foi vazia", () => {
		const workouts = [{ startedAt: at(2026, 12, 14), volumeKg: 5000 }];
		const result = compareWeeks(workouts, now);
		expect(result.remainingKg).toBe(0);
		expect(result.progress).toBeUndefined();
	});
});
