export type StreakBar = {
	weeksAgo: number;
	filled: boolean;
};

export function streakBars(streak: number, slots = 8): StreakBar[] {
	const filledWeeks = Math.min(streak, slots);

	return Array.from({ length: slots }, (_, index) => {
		const weeksAgo = slots - 1 - index;

		return { weeksAgo, filled: weeksAgo < filledWeeks };
	});
}
