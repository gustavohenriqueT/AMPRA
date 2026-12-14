import Dexie, { type EntityTable } from "dexie";
import type {
	Exercise,
	PersonalRecord,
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
};

db.version(1).stores({
	workouts: "id, startedAt",
	exercises: "id, name, muscleGroup",
	sets: "id, workoutId, exerciseId, [exerciseId+doneAt]",
	records: "id, exerciseId",
	unlocked: "key",
});
