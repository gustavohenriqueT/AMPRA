import { create } from "zustand";
import { type LogSetResult, logSet, logSetByName } from "../data/logSet";
import { listExercises } from "../data/repo/exerciseRepo";
import {
	finishWorkout,
	getActiveWorkout,
	listSets,
	startWorkout,
} from "../data/repo/workoutRepo";
import { seedExercises } from "../data/seed";
import type { Exercise, Workout, WorkoutSet } from "../data/types";

type WorkoutState = {
	active: Workout | undefined;
	sets: WorkoutSet[];
	exercises: Exercise[];
	loaded: boolean;
	load: () => Promise<void>;
	start: (title: string) => Promise<void>;
	finish: () => Promise<void>;
	addSet: (
		exerciseName: string,
		weightKg: number,
		reps: number,
	) => Promise<LogSetResult>;
};

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
	active: undefined,
	sets: [],
	exercises: [],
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

	start: async (title) => {
		await startWorkout(title);
		set({ active: await getActiveWorkout(), sets: [] });
	},

	finish: async () => {
		const { active } = get();

		if (!active) {
			return;
		}

		await finishWorkout(active.id);
		set({ active: undefined, sets: [] });
	},

	addSet: async (exerciseName, weightKg, reps) => {
		const { active } = get();

		if (!active) {
			throw new Error("No active workout");
		}

		const result = await logSetByName({
			workoutId: active.id,
			exerciseName,
			weightKg,
			reps,
		});

		const [sets, exercises] = await Promise.all([
			listSets(active.id),
			listExercises(),
		]);

		set({ sets, exercises });

		return result;
	},
}));
