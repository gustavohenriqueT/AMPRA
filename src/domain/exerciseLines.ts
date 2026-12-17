import { cleanName } from "./exerciseName";

export function parseExerciseLines(text: string): string[] {
	return text
		.split("\n")
		.map((line) => cleanName(line))
		.filter((name) => name !== "");
}

export function namesForIds(
	ids: string[],
	exercises: { id: string; name: string }[],
): string[] {
	const nameById = new Map(
		exercises.map((exercise) => [exercise.id, exercise.name] as const),
	);

	return ids.flatMap((id) => {
		const name = nameById.get(id);

		return name === undefined ? [] : [name];
	});
}
