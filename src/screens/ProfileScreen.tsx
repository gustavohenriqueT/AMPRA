import { useEffect, useState } from "react";
import { BackupSection } from "../components/BackupSection";
import { SettingsRow } from "../components/SettingsRow";
import { StatTile } from "../components/StatTile";
import { goalForWeek } from "../domain/goals";
import { bestStreak } from "../domain/streak";
import { trainingSinceLabel } from "../domain/trainingSince";
import { startOfWeek } from "../domain/weeks";
import { useHomeStore } from "../state/homeStore";
import { useProgressStore } from "../state/progressStore";
import { GoalPicker } from "./GoalPicker";

export function ProfileScreen() {
	const goalHistory = useHomeStore((state) => state.goalHistory);
	const workoutStarts = useHomeStore((state) => state.workoutStarts);
	const homeLoaded = useHomeStore((state) => state.loaded);
	const loadHome = useHomeStore((state) => state.load);
	const chooseGoal = useHomeStore((state) => state.chooseGoal);
	const recordCount = useProgressStore((state) => state.records.length);
	const recordsLoaded = useProgressStore((state) => state.loaded);
	const loadRecords = useProgressStore((state) => state.load);
	const [editing, setEditing] = useState(false);

	useEffect(() => {
		loadHome();
		loadRecords();
	}, [loadHome, loadRecords]);

	if (!homeLoaded || !recordsLoaded) {
		return null;
	}

	const now = Date.now();
	const goalOf = (weekStart: number) => goalForWeek(goalHistory, weekStart);
	const goal = goalOf(startOfWeek(now));

	if (editing) {
		return (
			<GoalPicker
				initial={goal > 0 ? goal : undefined}
				onConfirm={async (weeklyGoal) => {
					await chooseGoal(weeklyGoal);
					setEditing(false);
				}}
				onCancel={() => setEditing(false)}
			/>
		);
	}

	const since = trainingSinceLabel(workoutStarts);
	const best = bestStreak(workoutStarts, goalOf, now);
	const goalText =
		goal > 0 ? `${goal} ${goal === 1 ? "treino" : "treinos"}` : "Escolher";

	return (
		<section className="flex flex-col gap-3.5 px-5 pt-4 text-texto">
			<header className="mt-2.5">
				<h1 className="font-display text-[44px] font-extrabold leading-none">
					Perfil
				</h1>
				{since ? (
					<p className="mt-2 text-sm text-claro">Treinando desde {since}</p>
				) : null}
			</header>

			<div className="flex gap-2.5">
				<StatTile value={workoutStarts.length} label="Treinos" />
				<StatTile value={best} label="Melhor streak" />
				<StatTile value={recordCount} label="Recordes" />
			</div>

			<div className="divide-y divide-borda rounded-2xl border border-borda bg-surface px-4">
				<SettingsRow
					label="Meta semanal"
					value={goalText}
					onClick={() => setEditing(true)}
				/>
			</div>
			<BackupSection />
		</section>
	);
}
