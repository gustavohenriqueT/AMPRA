import { cleanName } from "../../domain/exerciseName";
import { db } from "../db";
import type { RoutineDay } from "../types";

export type NewRoutineDay = Pick<RoutineDay, "name" | "exerciseIds">;

export function listRoutineDays(): Promise<RoutineDay[]> {
	return db.routineDays.orderBy("position").toArray();
}

export async function addRoutineDay(input: NewRoutineDay): Promise<RoutineDay> {
	const name = cleanName(input.name);

	if (name === "") {
		throw new Error("Day name is required");
	}

	return db.transaction("rw", db.routineDays, async () => {
		const last = await db.routineDays.orderBy("position").last();
		const day: RoutineDay = {
			id: crypto.randomUUID(),
			name,
			position: last ? last.position + 1 : 0,
			exerciseIds: input.exerciseIds,
			updatedAt: Date.now(),
		};

		await db.routineDays.add(day);

		return day;
	});
}

export async function updateRoutineDay(
	id: string,
	changes: Partial<NewRoutineDay>,
): Promise<void> {
	const next: Partial<RoutineDay> = { ...changes, updatedAt: Date.now() };

	if (changes.name !== undefined) {
		next.name = cleanName(changes.name);

		if (next.name === "") {
			throw new Error("Day name is required");
		}
	}

	await db.routineDays.update(id, next);
}

export async function removeRoutineDay(id: string): Promise<void> {
	await db.routineDays.delete(id);
}
