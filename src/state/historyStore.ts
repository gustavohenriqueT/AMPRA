import { create } from "zustand";
import { listWorkoutHistory } from "../data/repo/historyRepo";
import type { HistoryItem } from "../domain/workoutHistory";

type HistoryState = {
	items: HistoryItem[];
	loaded: boolean;
	load: () => Promise<void>;
};

export const useHistoryStore = create<HistoryState>((set) => ({
	items: [],
	loaded: false,
	load: async () => {
		const items = await listWorkoutHistory();

		set({ items, loaded: true });
	},
}));
