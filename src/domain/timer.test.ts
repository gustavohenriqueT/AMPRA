import { describe, expect, it } from "vitest";
import { elapsedMs, formatDuration } from "./timer";

describe("elapsedMs", () => {
	it("returns the time between start and now", () => {
		expect(elapsedMs(1000, 4500)).toBe(3500);
	});

	it("never returns a negative value", () => {
		expect(elapsedMs(5000, 4000)).toBe(0);
	});
});

describe("formatDuration", () => {
	it("formats under one hour as mm:ss", () => {
		expect(formatDuration(58 * 60_000 + 12_000)).toBe("58:12");
	});

	it("pads minutes and seconds", () => {
		expect(formatDuration(5_000)).toBe("00:05");
	});

	it("shows hours after the first hour", () => {
		expect(formatDuration(3_600_000 + 5 * 60_000 + 9_000)).toBe("1:05:09");
	});

	it("drops the milliseconds", () => {
		expect(formatDuration(1_999)).toBe("00:01");
	});
});
