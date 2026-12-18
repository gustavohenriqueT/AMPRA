import type { RoutineWorkout } from "../../domain/routine";
import type { WorkoutVolume } from "../../domain/weeklyVolume";
import { workoutVolumes } from "../../domain/workoutVolumes";
import { db } from "../db";
import type { Workout, WorkoutSet } from "../types";

export async function startWorkout(
	title: string,
	routineDayId?: string,
): Promise<Workout> {
	const now = Date.now();
	const workout: Workout = {
		id: crypto.randomUUID(),
		title,
		startedAt: now,
		updatedAt: now,
		routineDayId,
	};
	await db.workouts.add(workout);
	return workout;
}

export function getActiveWorkout(): Promise<Workout | undefined> {
	return db.workouts
		.orderBy("startedAt")
		.reverse()
		.filter((workout) => workout.endedAt === undefined)
		.first();
}

export async function finishWorkout(id: string): Promise<number> {
	const now = Date.now();
	await db.workouts.update(id, { endedAt: now, updatedAt: now });
	return now;
}

export type NewSet = Pick<
	WorkoutSet,
	"workoutId" | "exerciseId" | "weightKg" | "reps" | "isPR" | "kind" | "rir"
>;

export async function addSet(input: NewSet): Promise<WorkoutSet> {
	const now = Date.now();
	const order = await db.sets
		.where("workoutId")
		.equals(input.workoutId)
		.count();
	const set: WorkoutSet = {
		...input,
		id: crypto.randomUUID(),
		order,
		doneAt: now,
		updatedAt: now,
	};
	await db.sets.add(set);
	return set;
}

export function listSets(workoutId: string): Promise<WorkoutSet[]> {
	return db.sets.where("workoutId").equals(workoutId).sortBy("order");
}

export async function listFinishedWorkoutStarts(): Promise<number[]> {
	const workouts = await db.workouts.toArray();

	return workouts
		.filter((workout) => typeof workout.endedAt === "number")
		.map((workout) => workout.startedAt);
}

export async function listFinishedWorkoutVolumes(): Promise<WorkoutVolume[]> {
	const workouts = await db.workouts.toArray();
	const finished = workouts.filter(
		(workout) => typeof workout.endedAt === "number",
	);
	const sets = await db.sets.toArray();

	return workoutVolumes(finished, sets);
}

export function listRoutineWorkouts(): Promise<RoutineWorkout[]> {
	return db.workouts.toArray();
}

export function listExerciseSets(exerciseId: string): Promise<WorkoutSet[]> {
	return db.sets.filter((set) => set.exerciseId === exerciseId).toArray();
}
