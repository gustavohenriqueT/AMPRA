import { describe, expect, it } from "vitest";
import { oneRepMax } from "./oneRepMax";

describe("oneRepMax", () => {
	it("usa o próprio peso quando é 1 repetição", () => {
		expect(oneRepMax(100, 1)).toBe(100);
	});

	it("estima pela fórmula de Epley", () => {
		expect(oneRepMax(65, 8)).toBeCloseTo(82.33, 2);
		expect(oneRepMax(60, 10)).toBeCloseTo(80, 2);
	});

	it("devolve 0 para peso ou repetições inválidos", () => {
		expect(oneRepMax(0, 5)).toBe(0);
		expect(oneRepMax(50, 0)).toBe(0);
	});
});
