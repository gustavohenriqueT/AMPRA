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

	it("unlocks first-workout after the first workout", () => {
		const input = { ...none, workoutCount: 1 };

		expect(unlockedAchievements(input)).toContain("first-workout");
	});

	it("does not unlock streak-4 with a 3-week streak", () => {
		const input = { ...none, streakWeeks: 3 };

		expect(unlockedAchievements(input)).not.toContain("streak-4");
	});

	it("unlocks streak-4 at 4 weeks but not streak-8", () => {
		const input = { ...none, streakWeeks: 4 };

		const result = unlockedAchievements(input);

		expect(result).toContain("streak-4");
		expect(result).not.toContain("streak-8");
	});

	it("unlocks both streak achievements at 8 weeks", () => {
		const input = { ...none, streakWeeks: 8 };

		expect(unlockedAchievements(input)).toEqual(["streak-4", "streak-8"]);
	});
});
