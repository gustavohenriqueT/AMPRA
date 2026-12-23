const MS_PER_MINUTE = 60000;
const MINUTES_PER_HOUR = 60;

export function durationLabel(durationMs: number): string {
	const total = Math.round(durationMs / MS_PER_MINUTE);

	if (total < MINUTES_PER_HOUR) {
		return `${total} min`;
	}

	const hours = Math.floor(total / MINUTES_PER_HOUR);
	const minutes = total % MINUTES_PER_HOUR;

	if (minutes === 0) {
		return `${hours}h`;
	}

	return `${hours}h ${String(minutes).padStart(2, "0")}`;
}

function plural(count: number, singular: string, many: string): string {
	return `${count} ${count === 1 ? singular : many}`;
}

export function historyDetailLabel(
	setCount: number,
	exerciseCount: number,
): string {
	const sets = plural(setCount, "série", "séries");
	const exercises = plural(exerciseCount, "exercício", "exercícios");

	return `${sets} · ${exercises}`;
}

export function historyCountLabel(count: number): string {
	if (count === 0) {
		return "Nenhum treino registrado";
	}

	return `${plural(count, "treino", "treinos")} ${
		count === 1 ? "registrado" : "registrados"
	}`;
}
