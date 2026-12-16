import { useEffect, useState } from "react";
import { goalForWeek } from "../domain/goals";
import { currentStreak } from "../domain/streak";
import { weekProgress } from "../domain/weekProgress";
import { startOfWeek } from "../domain/weeks";
import { useHomeStore } from "../state/homeStore";
import { GoalPicker } from "./GoalPicker";

const DAYS = [
	{ short: "S", name: "segunda" },
	{ short: "T", name: "terça" },
	{ short: "Q", name: "quarta" },
	{ short: "Q", name: "quinta" },
	{ short: "S", name: "sexta" },
	{ short: "S", name: "sábado" },
	{ short: "D", name: "domingo" },
];

const mutedStyle = { color: "var(--color-claro)", margin: 0 } as const;

const cardStyle = {
	background: "var(--color-surface, #1B393C)",
	border: "1px solid var(--color-border, #2A4F53)",
	borderRadius: 16,
	padding: 20,
} as const;

const bigNumberStyle = {
	fontFamily: "var(--font-display)",
	fontSize: 64,
	lineHeight: 1,
	margin: "4px 0 0",
} as const;

function dotStyle(done: boolean, isToday: boolean) {
	return {
		width: 32,
		height: 32,
		borderRadius: "50%",
		background: done ? "var(--color-principal, #2D7980)" : "transparent",
		border: `2px solid ${
			isToday ? "var(--color-claro, #80C8CF)" : "var(--color-border, #2A4F53)"
		}`,
	} as const;
}

type Props = { onStart: () => void };

export function HomeScreen({ onStart }: Props) {
	const { goalHistory, workoutStarts, loaded, load, chooseGoal } =
		useHomeStore();
	const [editing, setEditing] = useState(false);

	useEffect(() => {
		load();
	}, [load]);

	if (!loaded) {
		return null;
	}

	const now = Date.now();
	const goal = goalForWeek(goalHistory, startOfWeek(now));

	if (goal === 0 || editing) {
		return (
			<GoalPicker
				initial={goal > 0 ? goal : undefined}
				onConfirm={async (weeklyGoal) => {
					await chooseGoal(weeklyGoal);
					setEditing(false);
				}}
				onCancel={goal > 0 ? () => setEditing(false) : undefined}
			/>
		);
	}

	const streak = currentStreak(
		workoutStarts,
		(weekStart) => goalForWeek(goalHistory, weekStart),
		now,
	);
	const progress = weekProgress(workoutStarts, now);

	return (
		<div style={{ padding: 24, display: "grid", gap: 16 }}>
			<section style={cardStyle}>
				<p style={mutedStyle}>Sequência</p>
				<p style={bigNumberStyle}>
					{streak}{" "}
					<span style={{ ...mutedStyle, fontSize: 20 }}>
						{streak === 1 ? "semana" : "semanas"}
					</span>
				</p>

				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						margin: "20px 0 16px",
					}}
				>
					{DAYS.map((day, index) => {
						const done = progress.days[index] === true;

						return (
							<div
								key={day.name}
								style={{ display: "grid", justifyItems: "center", gap: 6 }}
							>
								<div
									role="img"
									aria-label={`${day.name}: ${done ? "treinou" : "sem treino"}`}
									style={dotStyle(done, index === progress.todayIndex)}
								/>
								<span style={mutedStyle}>{day.short}</span>
							</div>
						);
					})}
				</div>

				<p style={{ margin: 0 }}>
					{progress.count} de {goal} {goal === 1 ? "treino" : "treinos"} nesta
					semana
				</p>
			</section>

			<button type="button" className="button" onClick={onStart}>
				Iniciar treino
			</button>
			<button
				type="button"
				className="button-secondary"
				onClick={() => setEditing(true)}
			>
				Alterar meta semanal
			</button>
		</div>
	);
}
