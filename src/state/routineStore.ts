import { create } from "zustand";
import { findOrCreateExercise, listExercises } from "../data/repo/exerciseRepo";
import {
	addRoutineDay,
	listRoutineDays,
	removeRoutineDay,
	updateRoutineDay,
} from "../data/repo/routineRepo";
import { listRoutineWorkouts } from "../data/repo/workoutRepo";
import type { Exercise, RoutineDay } from "../data/types";
import { lastDoneRoutineDayId } from "../domain/routine";

type RoutineState = {
	days: RoutineDay[];
	exercises: Exercise[];
	lastDoneDayId: string | undefined;
	loaded: boolean;
	load: () => Promise<void>;
	addDay: (name: string, exerciseNames: string[]) => Promise<void>;
	updateDay: (
		id: string,
		name: string,
		exerciseNames: string[],
	) => Promise<void>;
	removeDay: (id: string) => Promise<void>;
};

async function resolveExerciseIds(names: string[]): Promise<string[]> {
	const ids: string[] = [];

	for (const name of names) {
		const exercise = await findOrCreateExercise(name);

		ids.push(exercise.id);
	}

	return [...new Set(ids)];
}

export const useRoutineStore = create<RoutineState>()((set, get) => ({
	days: [],
	exercises: [],
	lastDoneDayId: undefined,
	loaded: false,

	load: async () => {
		const [days, exercises, workouts] = await Promise.all([
			listRoutineDays(),
			listExercises(),
			listRoutineWorkouts(),
		]);

		set({
			days,
			exercises,
			lastDoneDayId: lastDoneRoutineDayId(workouts),
			loaded: true,
		});
	},

	addDay: async (name, exerciseNames) => {
		const exerciseIds = await resolveExerciseIds(exerciseNames);

		await addRoutineDay({ name, exerciseIds });
		await get().load();
	},

	updateDay: async (id, name, exerciseNames) => {
		const exerciseIds = await resolveExerciseIds(exerciseNames);

		await updateRoutineDay(id, { name, exerciseIds });
		await get().load();
	},

	removeDay: async (id) => {
		await removeRoutineDay(id);
		await get().load();
	},
}));
