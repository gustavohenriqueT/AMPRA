import { create } from "zustand";
import {
	listPersonalRecords,
	type NamedRecord,
} from "../data/repo/progressRepo";

type ProgressState = {
	records: NamedRecord[];
	loaded: boolean;
	load: () => Promise<void>;
};

export const useProgressStore = create<ProgressState>((set) => ({
	records: [],
	loaded: false,
	load: async () => {
		const records = await listPersonalRecords();

		set({ records, loaded: true });
	},
}));
