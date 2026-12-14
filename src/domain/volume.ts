import type { SetInput } from "./types";

export function totalVolume(sets: SetInput[]): number {
	return sets.reduce((sum, set) => sum + set.weightKg * set.reps, 0);
}
