import { describe, expect, it } from "vitest";
import { lastDoneRoutineDayId, nextRoutineDay } from "./routine";

const days = [
	{ id: "back", name: "Costas e bíceps" },
	{ id: "chest", name: "Peito, ombro e tríceps" },
	{ id: "legs", name: "Pernas 1" },
];

describe("nextRoutineDay", () => {
	it("starts at the first day when nothing was done yet", () => {
		expect(nextRoutineDay(days, undefined)?.id).toBe("back");
	});

	it("moves to the day after the last one done", () => {
		expect(nextRoutineDay(days, "back")?.id).toBe("chest");
	});

	it("wraps around after the last day", () => {
		expect(nextRoutineDay(days, "legs")?.id).toBe("back");
	});

	it("restarts at the first day when the last day no longer exists", () => {
		expect(nextRoutineDay(days, "deleted-day")?.id).toBe("back");
	});

	it("returns undefined when the routine has no days", () => {
		expect(nextRoutineDay([], "back")).toBeUndefined();
	});
});

describe("lastDoneRoutineDayId", () => {
	const done = (startedAt: number, routineDayId?: string) => ({
		startedAt,
		endedAt: startedAt + 1,
		routineDayId,
	});

	it("returns the day of the most recent finished workout", () => {
		const workouts = [done(1, "back"), done(3, "legs"), done(2, "chest")];

		expect(lastDoneRoutineDayId(workouts)).toBe("legs");
	});

	it("ignores workouts that were never finished", () => {
		const open = { startedAt: 9, routineDayId: "legs" };

		expect(lastDoneRoutineDayId([done(1, "back"), open])).toBe("back");
	});

	it("ignores workouts without a routine day", () => {
		expect(lastDoneRoutineDayId([done(1, "back"), done(2)])).toBe("back");
	});

	it("returns undefined when there is nothing to go on", () => {
		expect(lastDoneRoutineDayId([])).toBeUndefined();
	});
});
