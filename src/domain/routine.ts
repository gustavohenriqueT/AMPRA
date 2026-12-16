export function nextRoutineDay<T extends { id: string }>(
	days: T[],
	lastDoneId: string | undefined,
): T | undefined {
	if (days.length === 0) {
		return undefined;
	}

	const lastIndex = days.findIndex((day) => day.id === lastDoneId);

	if (lastIndex === -1) {
		return days[0];
	}

	return days[(lastIndex + 1) % days.length];
}
