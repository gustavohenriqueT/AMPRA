import { create } from "zustand";
import { listGoalHistory, setWeeklyGoal } from "../data/repo/goalRepo";
import { listFinishedWorkoutStarts } from "../data/repo/workoutRepo";
import type { GoalChange } from "../domain/goals";

type HomeState = {
	goalHistory: GoalChange[];
	workoutStarts: number[];
	loaded: boolean;
	load: () => Promise<void>;
	chooseGoal: (weeklyGoal: number) => Promise<void>;
};

export const useHomeStore = create<HomeState>()((set) => ({
	goalHistory: [],
	workoutStarts: [],
	loaded: false,

	load: async () => {
		const [goalHistory, workoutStarts] = await Promise.all([
			listGoalHistory(),
			listFinishedWorkoutStarts(),
		]);

		set({ goalHistory, workoutStarts, loaded: true });
	},

	chooseGoal: async (weeklyGoal) => {
		await setWeeklyGoal(weeklyGoal);
		set({ goalHistory: await listGoalHistory() });
	},
}));
