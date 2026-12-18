import { create } from "zustand";
import { listFinishedWorkoutVolumes } from "../data/repo/workoutRepo";
import type { WorkoutVolume } from "../domain/weeklyVolume";

type VolumeState = {
	volumes: WorkoutVolume[];
	loaded: boolean;
	load: () => Promise<void>;
};

export const useVolumeStore = create<VolumeState>((set) => ({
	volumes: [],
	loaded: false,
	load: async () => {
		const volumes = await listFinishedWorkoutVolumes();

		set({ volumes, loaded: true });
	},
}));
