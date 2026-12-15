import { describe, expect, it } from "vitest";
import {
	isValidReps,
	isValidWeight,
	MAX_REPS,
	MAX_WEIGHT_KG,
	MIN_REPS,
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
