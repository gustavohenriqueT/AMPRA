import { create } from "zustand";
import { type LogSetResult, logSetByName } from "../data/logSet";
import { listExercises } from "../data/repo/exerciseRepo";
import {
	finishWorkout,
	getActiveWorkout,
	listExerciseSets,
	listSets,
	startWorkout,
} from "../data/repo/workoutRepo";
import { seedExercises } from "../data/seed";
import type { Exercise, Workout, WorkoutSet } from "../data/types";
import { type LastSession, lastSession } from "../domain/lastSession";
import { summarizeWorkout, type WorkoutSummary } from "../domain/summary";
import type { SetKind } from "../domain/types";

export type FinishedWorkout = {
	title: string;
	endedAt: number;
	summary: WorkoutSummary;
};

type WorkoutState = {
	active: Workout | undefined;
	sets: WorkoutSet[];
	exercises: Exercise[];
	finished: FinishedWorkout | undefined;
	loaded: boolean;
	load: () => Promise<void>;
	start: (title: string, routineDayId?: string) => Promise<void>;
	finish: () => Promise<void>;
	dismissSummary: () => void;
	lastSessionFor: (exerciseId: string) => Promise<LastSession | undefined>;
	addSet: (
		exerciseName: string,
		weightKg: number,
		reps: number,
		kind: SetKind,
		rir?: number,
	) => Promise<LogSetResult>;
};

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
	active: undefined,
	sets: [],
	exercises: [],
	finished: undefined,
	loaded: false,

	load: async () => {
		await seedExercises();

		const [active, exercises] = await Promise.all([
			getActiveWorkout(),
			listExercises(),
		]);
		const sets = active ? await listSets(active.id) : [];

		set({ active, sets, exercises, loaded: true });
	},

	start: async (title, routineDayId) => {
		await startWorkout(title, routineDayId);
		set({ active: await getActiveWorkout(), sets: [] });
	},

	finish: async () => {
		const { active, sets } = get();

		if (!active) {
			return;
		}

		const endedAt = await finishWorkout(active.id);
		const summary = summarizeWorkout({
			startedAt: active.startedAt,
			endedAt,
			sets,
		});

		set({
			active: undefined,
			sets: [],
			finished: { title: active.title, endedAt, summary },
		});
	},

	lastSessionFor: async (exerciseId) => {
		const { active } = get();

		if (!active) {
			return undefined;
		}

		const history = await listExerciseSets(exerciseId);

		return lastSession(history, exerciseId, active.id);
	},

	dismissSummary: () => {
		set({ finished: undefined });
	},

	addSet: async (exerciseName, weightKg, reps, kind, rir) => {
		const { active } = get();

		if (!active) {
			throw new Error("No active workout");
		}

		const result = await logSetByName({
			workoutId: active.id,
			exerciseName,
			weightKg,
			reps,
			kind,
			rir,
		});

		const [sets, exercises] = await Promise.all([
			listSets(active.id),
			listExercises(),
		]);

		set({ sets, exercises });

		return result;
	},
}));
