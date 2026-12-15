import { create } from "zustand";
import {
	finishWorkout,
	getActiveWorkout,
	startWorkout,
} from "../data/repo/workoutRepo";
import type { Workout } from "../data/types";

type WorkoutState = {
	active: Workout | undefined;
	loaded: boolean;
	load: () => Promise<void>;
	start: (title: string) => Promise<void>;
	finish: () => Promise<void>;
};

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
	active: undefined,
	loaded: false,

	load: async () => {
		const active = await getActiveWorkout();
		set({ active, loaded: true });
	},

	start: async (title) => {
		await startWorkout(title);
		set({ active: await getActiveWorkout() });
	},

	finish: async () => {
		const { active } = get();

		if (!active) {
			return;
		}

		await finishWorkout(active.id);
		set({ active: undefined });
	},
}));
