import { describe, expect, it } from "vitest";
import { nextRoutineDay } from "./routine";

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
