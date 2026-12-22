import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { db } from "../db";
import { logSetByName } from "../logSet";
import { listPersonalRecords } from "./progressRepo";
import { startWorkout } from "./workoutRepo";

beforeEach(async () => {
	await Promise.all(db.tables.map((table) => table.clear()));
});

async function log(workoutId: string, weightKg: number) {
	await logSetByName({
		workoutId,
		exerciseName: "Remada",
		weightKg,
		reps: 8,
	});
}

describe("listPersonalRecords", () => {
	it("devolve lista vazia sem treinos", async () => {
		expect(await listPersonalRecords()).toEqual([]);
	});

	it("ignora a primeira série e traz o PR com o nome do exercício", async () => {
		const workout = await startWorkout("Costas");
		await log(workout.id, 60);
		await log(workout.id, 65);

		const records = await listPersonalRecords();

		expect(records).toHaveLength(1);
		expect(records[0]).toMatchObject({
			exerciseName: "Remada",
			weightKg: 65,
			reps: 8,
		});
	});

	it("conta um recorde por exercício em cada treino", async () => {
		const first = await startWorkout("Costas");
		await log(first.id, 60);
		await log(first.id, 65);
		await log(first.id, 70);
		const second = await startWorkout("Costas");
		await log(second.id, 75);

		const records = await listPersonalRecords();

		expect(records).toHaveLength(2);
	});
});
