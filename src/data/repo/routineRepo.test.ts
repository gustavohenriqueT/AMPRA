import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { db } from "../db";
import {
	addRoutineDay,
	listRoutineDays,
	removeRoutineDay,
	updateRoutineDay,
} from "./routineRepo";
import { startWorkout } from "./workoutRepo";

beforeEach(async () => {
	await Promise.all(db.tables.map((table) => table.clear()));
});

describe("routine days", () => {
	it("lists days in the order they were added", async () => {
		await addRoutineDay({ name: "Costas e bíceps", exerciseIds: [] });
		await addRoutineDay({ name: "Pernas 1", exerciseIds: [] });

		const days = await listRoutineDays();

		expect(days.map((day) => day.name)).toEqual([
			"Costas e bíceps",
			"Pernas 1",
		]);
		expect(days.map((day) => day.position)).toEqual([0, 1]);
	});

	it("cleans the name and rejects an empty one", async () => {
		const day = await addRoutineDay({ name: "  Pernas   1 ", exerciseIds: [] });

		expect(day.name).toBe("Pernas 1");
		await expect(
			addRoutineDay({ name: "   ", exerciseIds: [] }),
		).rejects.toThrow();
		expect(await db.routineDays.count()).toBe(1);
	});

	it("keeps the order of the remaining days after a removal", async () => {
		const first = await addRoutineDay({ name: "A", exerciseIds: [] });

		await addRoutineDay({ name: "B", exerciseIds: [] });
		await addRoutineDay({ name: "C", exerciseIds: [] });
		await removeRoutineDay(first.id);

		const days = await listRoutineDays();

		expect(days.map((day) => day.name)).toEqual(["B", "C"]);
	});

	it("cleans the name on update and rejects an empty one", async () => {
		const day = await addRoutineDay({ name: "A", exerciseIds: [] });

		await updateRoutineDay(day.id, { name: "  Pernas   2 " });
		await expect(updateRoutineDay(day.id, { name: " " })).rejects.toThrow();

		const [saved] = await listRoutineDays();

		expect(saved?.name).toBe("Pernas 2");
	});
});

describe("startWorkout with a routine day", () => {
	it("stores which routine day the workout belongs to", async () => {
		const workout = await startWorkout("Teste", "day-1");

		expect(workout.routineDayId).toBe("day-1");
		expect((await db.workouts.get(workout.id))?.routineDayId).toBe("day-1");
	});
});
