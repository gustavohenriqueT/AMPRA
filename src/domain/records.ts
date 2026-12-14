import { oneRepMax } from "./oneRepMax";
import type { SetInput } from "./types";

export function isPersonalRecord(
	candidate: SetInput,
	previousBestOneRepMax: number | undefined,
): boolean {
	if (previousBestOneRepMax === undefined) {
		return false;
	}
	const candidateOneRepMax = oneRepMax(candidate.weightKg, candidate.reps);
	return candidateOneRepMax > previousBestOneRepMax;
}
