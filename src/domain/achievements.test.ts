import { describe, expect, it } from "vitest";
import { unlockedAchievements } from "./achievements";

const none = { workoutCount: 0, prCount: 0, streakWeeks: 0 };

describe("unlockedAchievements", () => {
	it("unlocks nothing for a brand new user", () => {
		expect(unlockedAchievements(none)).toEqual([]);
	});

	it("unlocks first-pr after the first personal record", () => {
		const input = { ...none, prCount: 1 };

		expect(unlockedAchievements(input)).toContain("first-pr");
	});
});
