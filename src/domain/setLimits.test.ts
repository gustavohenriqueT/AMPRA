import { describe, expect, it } from "vitest";
import {
	isValidReps,
	isValidRir,
	isValidWeight,
	MAX_REPS,
	MAX_RIR,
	MAX_WEIGHT_KG,
	MIN_REPS,
	MIN_RIR,
} from "./setLimits";

describe("isValidWeight", () => {
	it("accepts loads above zero up to the limit", () => {
		expect(isValidWeight(0.5)).toBe(true);
		expect(isValidWeight(MAX_WEIGHT_KG)).toBe(true);
	});

	it.each([0, -5, Number.NaN, Number.POSITIVE_INFINITY, MAX_WEIGHT_KG + 1])(
		"rejects %s",
		(value) => {
			expect(isValidWeight(value)).toBe(false);
		},
	);
});

describe("isValidReps", () => {
	it("accepts whole numbers from the minimum to the maximum", () => {
		expect(isValidReps(MIN_REPS)).toBe(true);
		expect(isValidReps(MAX_REPS)).toBe(true);
	});

	it.each([0, -1, 1.5, Number.NaN, MAX_REPS + 1])("rejects %s", (value) => {
		expect(isValidReps(value)).toBe(false);
	});
});

describe("isValidRir", () => {
	it("accepts whole numbers from the minimum to the maximum", () => {
		expect(isValidRir(MIN_RIR)).toBe(true);
		expect(isValidRir(MAX_RIR)).toBe(true);
	});

	it.each([-1, MAX_RIR + 1, 1.5, Number.NaN])("rejects %s", (value) => {
		expect(isValidRir(value)).toBe(false);
	});
});
