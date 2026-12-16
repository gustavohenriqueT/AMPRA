import { describe, expect, it } from "vitest";
import { weekProgress } from "./weekProgress";

const at = (day: number, hour = 12) => new Date(2026, 11, day, hour).getTime();

const week = (...trained: number[]) =>
	Array.from({ length: 7 }, (_, index) => trained.includes(index));

describe("weekProgress", () => {
	const wednesday = at(16);

	it("starts empty when there are no workouts", () => {
		expect(weekProgress([], wednesday)).toEqual({
			days: week(),
			count: 0,
			todayIndex: 2,
		});
	});

	it("marks the days trained in the current week", () => {
		const progress = weekProgress([at(14, 18), at(16, 7)], wednesday);

		expect(progress.days).toEqual(week(0, 2));
		expect(progress.count).toBe(2);
	});

	it("ignores workouts from other weeks", () => {
		const progress = weekProgress([at(13, 23), at(21, 8)], wednesday);

		expect(progress.days).toEqual(week());
		expect(progress.count).toBe(0);
	});

	it("counts two workouts on the same day but lights one day", () => {
		const progress = weekProgress([at(14, 7), at(14, 19)], wednesday);

		expect(progress.days).toEqual(week(0));
		expect(progress.count).toBe(2);
	});

	it("treats Sunday as the last day of the week", () => {
		const progress = weekProgress([at(20)], at(20, 23));

		expect(progress.days).toEqual(week(6));
		expect(progress.todayIndex).toBe(6);
	});
});
