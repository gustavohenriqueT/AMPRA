import type { SetKind } from "../domain/types";

export type Workout = {
	id: string;
	title: string;
	startedAt: number;
	endedAt?: number;
	updatedAt: number;
	routineDayId?: string;
};

export type Exercise = {
	id: string;
	name: string;
	muscleGroup: string;
	isCustom: boolean;
	updatedAt: number;
};

export type WorkoutSet = {
	id: string;
	workoutId: string;
	exerciseId: string;
	order: number;
	weightKg: number;
	reps: number;
	doneAt: number;
	isPR: boolean;
	updatedAt: number;
	kind: SetKind;
	rir?: number;
};

export type PersonalRecord = {
	id: string;
	exerciseId: string;
	setId: string;
	weightKg: number;
	reps: number;
	oneRepMax: number;
	achievedAt: number;
};

export type Unlocked = {
	key: string;
	unlockedAt: number;
};

export type Goal = {
	id: string;
	effectiveFrom: number;
	weeklyGoal: number;
	updatedAt: number;
};

export type RoutineDay = {
	id: string;
	name: string;
	position: number;
	exerciseIds: string[];
	updatedAt: number;
};
