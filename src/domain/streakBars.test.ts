import { describe, expect, it } from "vitest";
import { streakBars } from "./streakBars";

describe("streakBars", () => {
	it("fills the most recent weeks of the streak", () => {
		expect(streakBars(5).map((bar) => bar.filled)).toEqual([
			false,
			false,
			false,
			true,
			true,
			true,
			true,
			true,
		]);
	});

	it("leaves every bar empty without a streak", () => {
		expect(streakBars(0).every((bar) => !bar.filled)).toBe(true);
	});

	it("fills every bar when the streak is longer than the bars", () => {
		expect(streakBars(12).every((bar) => bar.filled)).toBe(true);
	});

	it("counts the weeks ago from the oldest bar down to this week", () => {
		expect(streakBars(1).map((bar) => bar.weeksAgo)).toEqual([
			7, 6, 5, 4, 3, 2, 1, 0,
		]);
	});
});
