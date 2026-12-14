import { db } from "../db";
import type { Exercise } from "../types";

export function listExercises(): Promise<Exercise[]> {
	return db.exercises.orderBy("name").toArray();
}
