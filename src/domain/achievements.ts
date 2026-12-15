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

	if (input.workoutCount >= 1) {
		unlocked.push("first-workout");
	}

	if (input.streakWeeks >= 4) {
		unlocked.push("streak-4");
	}

	if (input.streakWeeks >= 8) {
		unlocked.push("streak-8");
	}

	return unlocked;
}
