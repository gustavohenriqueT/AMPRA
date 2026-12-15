import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { goalForWeek } from "../../domain/goals";
import { db } from "../db";
import { listGoalHistory, setWeeklyGoal } from "./goalRepo";

const week1Wednesday = new Date(2026, 11, 16, 10).getTime();
const week1Monday = new Date(2026, 11, 14).getTime();
const week2Wednesday = new Date(2026, 11, 23, 10).getTime();
const week2Monday = new Date(2026, 11, 21).getTime();

beforeEach(async () => {
	await db.goals.clear();
});

describe("goal history", () => {
	it("starts empty", async () => {
		expect(await listGoalHistory()).toEqual([]);
	});

	it("takes effect from the Monday of the current week", async () => {
		await setWeeklyGoal(4, week1Wednesday);

		expect(await listGoalHistory()).toEqual([
			{ effectiveFrom: week1Monday, weeklyGoal: 4 },
		]);
	});

	it("replaces the goal when changed twice in the same week", async () => {
		await setWeeklyGoal(4, week1Wednesday);
		await setWeeklyGoal(5, week1Wednesday);

		expect(await listGoalHistory()).toEqual([
			{ effectiveFrom: week1Monday, weeklyGoal: 5 },
		]);
	});

	it("keeps past goals when changed in a later week", async () => {
		await setWeeklyGoal(4, week1Wednesday);
		await setWeeklyGoal(5, week2Wednesday);

		const history = await listGoalHistory();

		expect(history).toHaveLength(2);
		expect(goalForWeek(history, week1Monday)).toBe(4);
		expect(goalForWeek(history, week2Monday)).toBe(5);
	});

	it("rejects an invalid goal and saves nothing", async () => {
		await expect(setWeeklyGoal(0, week1Wednesday)).rejects.toThrow();
		expect(await listGoalHistory()).toEqual([]);
	});
});
