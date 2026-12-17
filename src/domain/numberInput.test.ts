import { describe, expect, it } from "vitest";
import { formatInput, parseNumber } from "./numberInput";

describe("parseNumber", () => {
	it("reads a comma as the decimal separator", () => {
		expect(parseNumber("62,5")).toBe(62.5);
	});

	it("trims spaces and accepts a dot", () => {
		expect(parseNumber(" 62.5 ")).toBe(62.5);
	});

	it("returns NaN for text", () => {
		expect(parseNumber("abc")).toBeNaN();
	});
});

describe("formatInput", () => {
	it("uses a comma for decimals and nothing extra for whole numbers", () => {
		expect(formatInput(62.5)).toBe("62,5");
		expect(formatInput(60)).toBe("60");
	});
});
