import { describe, expect, it } from "vitest";
import { oneRepMax } from "./oneRepMax";
import { isPersonalRecord } from "./records";

describe("isPersonalRecord", () => {
	const previousBest = oneRepMax(65, 8);

	it("a primeira vez no exercício cria a base e não é PR", () => {
		expect(isPersonalRecord({ weightKg: 65, reps: 8 }, undefined)).toBe(false);
	});

	it("é PR quando o 1RM estimado supera o melhor anterior", () => {
		expect(isPersonalRecord({ weightKg: 70, reps: 8 }, previousBest)).toBe(
			true,
		);
	});

	it("não é PR quando empata com o melhor anterior", () => {
		expect(isPersonalRecord({ weightKg: 65, reps: 8 }, previousBest)).toBe(
			false,
		);
	});

	it("não é PR quando fica abaixo do melhor anterior", () => {
		expect(isPersonalRecord({ weightKg: 60, reps: 8 }, previousBest)).toBe(
			false,
		);
	});
});
