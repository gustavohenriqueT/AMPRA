import {
	personalRecords,
	type RecordEntry,
} from "../../domain/personalRecords";
import { db } from "../db";

export type NamedRecord = RecordEntry & { exerciseName: string };

export async function listPersonalRecords(): Promise<NamedRecord[]> {
	const [sets, exercises] = await Promise.all([
		db.sets.filter((set) => set.isPR).toArray(),
		db.exercises.toArray(),
	]);
	const names = new Map(
		exercises.map((exercise) => [exercise.id, exercise.name] as const),
	);

	return personalRecords(sets).map((record) => ({
		...record,
		exerciseName: names.get(record.exerciseId) ?? "Exercício",
	}));
}
