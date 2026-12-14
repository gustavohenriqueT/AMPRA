export function startOfWeek(timestamp: number): number {
	const date = new Date(timestamp);
	const daysSinceMonday = (date.getDay() + 6) % 7;
	return new Date(
		date.getFullYear(),
		date.getMonth(),
		date.getDate() - daysSinceMonday,
	).getTime();
}

export function previousWeek(weekStart: number): number {
	const date = new Date(weekStart);
	return new Date(
		date.getFullYear(),
		date.getMonth(),
		date.getDate() - 7,
	).getTime();
}
