import Dexie, { type EntityTable } from "dexie";
import type {
	Exercise,
	Goal,
	PersonalRecord,
	RoutineDay,
	Unlocked,
	Workout,
	WorkoutSet,
} from "./types";

export const db = new Dexie("ampra") as Dexie & {
	workouts: EntityTable<Workout, "id">;
	exercises: EntityTable<Exercise, "id">;
	sets: EntityTable<WorkoutSet, "id">;
	records: EntityTable<PersonalRecord, "id">;
	unlocked: EntityTable<Unlocked, "key">;
	goals: EntityTable<Goal, "id">;
	routineDays: EntityTable<RoutineDay, "id">;
};

db.version(1).stores({
	workouts: "id, startedAt",
	exercises: "id, name, muscleGroup",
	sets: "id, workoutId, exerciseId, [exerciseId+doneAt]",
	records: "id, exerciseId",
	unlocked: "key",
});

db.version(2).stores({
	goals: "id, effectiveFrom",
});

db.version(3)
	.stores({})
	.upgrade((tx) =>
		tx
			.table("sets")
			.toCollection()
			.modify((set) => {
				set.kind = "work";
			}),
	);

db.version(4).stores({ routineDays: "id, position" });
