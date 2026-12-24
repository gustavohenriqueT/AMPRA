import { type Backup, createBackup } from "../backup";
import { db } from "../db";

const TABLES = [
	db.workouts,
	db.exercises,
	db.sets,
	db.records,
	db.unlocked,
	db.goals,
	db.routineDays,
];

export async function exportBackup(now: number): Promise<Backup> {
	return db.transaction("r", TABLES, async () => {
		const [workouts, exercises, sets, records, unlocked, goals, routineDays] =
			await Promise.all([
				db.workouts.toArray(),
				db.exercises.toArray(),
				db.sets.toArray(),
				db.records.toArray(),
				db.unlocked.toArray(),
				db.goals.toArray(),
				db.routineDays.toArray(),
			]);

		return createBackup(
			{ workouts, exercises, sets, records, unlocked, goals, routineDays },
			now,
		);
	});
}

export async function restoreBackup(backup: Backup): Promise<void> {
	const { tables } = backup;

	await db.transaction("rw", TABLES, async () => {
		await Promise.all(TABLES.map((table) => table.clear()));
		await Promise.all([
			db.workouts.bulkAdd(tables.workouts),
			db.exercises.bulkAdd(tables.exercises),
			db.sets.bulkAdd(tables.sets),
			db.records.bulkAdd(tables.records),
			db.unlocked.bulkAdd(tables.unlocked),
			db.goals.bulkAdd(tables.goals),
			db.routineDays.bulkAdd(tables.routineDays),
		]);
	});
}
