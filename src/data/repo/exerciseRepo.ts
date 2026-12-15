import { cleanName, normalizeName } from "../../domain/exerciseName";
import { db } from "../db";
import type { Exercise } from "../types";

export function listExercises(): Promise<Exercise[]> {
	return db.exercises.orderBy("name").toArray();
}

export async function findOrCreateExercise(name: string): Promise<Exercise> {
	const cleaned = cleanName(name);

	if (cleaned === "") {
		throw new Error("Exercise name is required");
	}

	const wanted = normalizeName(cleaned);
	const all = await db.exercises.toArray();
	const existing = all.find(
		(exercise) => normalizeName(exercise.name) === wanted,
	);

	if (existing) {
		return existing;
	}

	const exercise: Exercise = {
		id: crypto.randomUUID(),
		name: cleaned,
		muscleGroup: "Outros",
		isCustom: true,
		updatedAt: Date.now(),
	};

	await db.exercises.add(exercise);

	return exercise;
}
