import { useEffect, useState } from "react";
import { goalForWeek } from "../domain/goals";
import { startOfWeek } from "../domain/weeks";
import { useHomeStore } from "../state/homeStore";
import { GoalPicker } from "./GoalPicker";

export function ProfileScreen() {
	const goalHistory = useHomeStore((state) => state.goalHistory);
	const loaded = useHomeStore((state) => state.loaded);
	const load = useHomeStore((state) => state.load);
	const chooseGoal = useHomeStore((state) => state.chooseGoal);
	const [editing, setEditing] = useState(false);

	useEffect(() => {
		load();
	}, [load]);

	if (!loaded) {
		return null;
	}

	const goal = goalForWeek(goalHistory, startOfWeek(Date.now()));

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

	return (
		<section className="flex flex-col gap-3.5 px-5 pt-4 text-texto">
			<h1 className="font-display text-[44px] font-extrabold leading-none">
				Perfil
			</h1>

			<div className="rounded-2xl border border-borda bg-surface p-4">
				<p className="text-xs font-semibold tracking-[0.14em] text-claro">
					META SEMANAL
				</p>
				<p className="mt-1.5 font-display text-[32px] font-bold leading-[1.1]">
					{goal > 0
						? `${goal} ${goal === 1 ? "treino" : "treinos"} por semana`
						: "Ainda não escolhida"}
				</p>
				<button
					type="button"
					onClick={() => setEditing(true)}
					className="mt-3.5 h-12 w-full rounded-[14px] border border-borda bg-escuro text-base font-semibold text-claro"
				>
					Alterar meta semanal
				</button>
			</div>
		</section>
	);
}
