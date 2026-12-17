export const MAX_WEIGHT_KG = 1000;
export const MIN_REPS = 1;
export const MAX_REPS = 100;
export const MIN_RIR = 0;
export const MAX_RIR = 3;

export function isValidWeight(weightKg: number): boolean {
	return Number.isFinite(weightKg) && weightKg > 0 && weightKg <= MAX_WEIGHT_KG;
}

export function isValidReps(reps: number): boolean {
	return Number.isInteger(reps) && reps >= MIN_REPS && reps <= MAX_REPS;
}

export function isValidRir(rir: number): boolean {
	return Number.isInteger(rir) && rir >= MIN_RIR && rir <= MAX_RIR;
}
