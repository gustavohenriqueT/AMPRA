import { describe, expect, it } from "vitest";
import { totalVolume } from "./volume";

describe("totalVolume", () => {
	it("devolve 0 sem séries", () => {
		expect(totalVolume([])).toBe(0);
	});

	it("soma peso vezes repetições de cada série", () => {
		const sets = [
			{ weightKg: 80, reps: 6 },
			{ weightKg: 80, reps: 5 },
		];
		expect(totalVolume(sets)).toBe(880);
	});
});
