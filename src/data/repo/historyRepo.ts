import { type HistoryItem, workoutHistory } from "../../domain/workoutHistory";
import { db } from "../db";

export async function listWorkoutHistory(): Promise<HistoryItem[]> {
	const [workouts, sets] = await Promise.all([
		db.workouts.toArray(),
		db.sets.toArray(),
	]);

	return workoutHistory(workouts, sets);
}
