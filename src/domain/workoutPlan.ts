import { normalizeName } from "./exerciseName";
import type { SetKind } from "./types";
import { workingSets } from "./workingSets";

export type Entry = { weightKg: number; reps: number };

export function workoutExercises(
	planned: string[],
	done: string[],
	added: string[],
): string[] {
	const seen = new Set<string>();
	const result: string[] = [];

	for (const name of [...planned, ...done, ...added]) {
		const key = normalizeName(name);

		if (key !== "" && !seen.has(key)) {
			seen.add(key);
			result.push(name);
		}
	}

	return result;
}

export function nextExercise(
	order: string[],
	current: string,
	doneKeys: Set<string>,
): string | undefined {
	const currentKey = normalizeName(current);
	const index = order.findIndex((name) => normalizeName(name) === currentKey);
	const candidates = [
		...order.slice(index + 1),
		...order.slice(0, Math.max(index, 0)),
	];

	return candidates.find((name) => {
		const key = normalizeName(name);

		return key !== currentKey && !doneKeys.has(key);
	});
}

export function draftEntry(
	done: { weightKg: number; reps: number; kind: SetKind }[],
	previous: Entry[],
): Entry | undefined {
	const source = workingSets(done).at(-1) ?? previous[0];

	return source ? { weightKg: source.weightKg, reps: source.reps } : undefined;
}
