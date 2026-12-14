export type AchievementInput = {
	workoutCount: number;
	prCount: number;
	streakWeeks: number;
};

export function unlockedAchievements(input: AchievementInput): string[] {
	const unlocked: string[] = [];

	if (input.prCount >= 1) {
		unlocked.push("first-pr");
	}

	return unlocked;
}
