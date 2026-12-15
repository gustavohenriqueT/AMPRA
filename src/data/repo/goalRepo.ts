import { type GoalChange, isValidWeeklyGoal } from "../../domain/goals";
import { startOfWeek } from "../../domain/weeks";
import { db } from "../db";

export async function listGoalHistory(): Promise<GoalChange[]> {
	const goals = await db.goals.orderBy("effectiveFrom").toArray();

	return goals.map(({ effectiveFrom, weeklyGoal }) => ({
		effectiveFrom,
		weeklyGoal,
	}));
}

export async function setWeeklyGoal(
	weeklyGoal: number,
	now = Date.now(),
): Promise<void> {
	if (!isValidWeeklyGoal(weeklyGoal)) {
		throw new Error("Weekly goal must be a whole number from 1 to 7");
	}

	const effectiveFrom = startOfWeek(now);
	const existing = await db.goals
		.where("effectiveFrom")
		.equals(effectiveFrom)
		.first();

	if (existing) {
		await db.goals.update(existing.id, { weeklyGoal, updatedAt: now });
		return;
	}

	await db.goals.add({
		id: crypto.randomUUID(),
		effectiveFrom,
		weeklyGoal,
		updatedAt: now,
	});
}
