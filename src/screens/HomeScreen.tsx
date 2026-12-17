import { useEffect, useState } from "react";
import { namesForIds } from "../domain/exerciseLines";
import { goalForWeek } from "../domain/goals";
import { nextRoutineDay } from "../domain/routine";
import { currentStreak } from "../domain/streak";
import { weekProgress } from "../domain/weekProgress";
import { startOfWeek } from "../domain/weeks";
import { useHomeStore } from "../state/homeStore";
import { useRoutineStore } from "../state/routineStore";
import { GoalPicker } from "./GoalPicker";
import { RoutineScreen } from "./RoutineScreen";
import { cardStyle, mutedStyle, titleStyle } from "./styles";

const DAYS = [
	{ short: "S", name: "segunda" },
	{ short: "T", name: "terça" },
	{ short: "Q", name: "quarta" },
	{ short: "Q", name: "quinta" },
	{ short: "S", name: "sexta" },
	{ short: "S", name: "sábado" },
	{ short: "D", name: "domingo" },
];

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

type Props = {
	onStart: (title: string, routineDayId?: string) => void;
};

export function HomeScreen({ onStart }: Props) {
	const { goalHistory, workoutStarts, loaded, load, chooseGoal } =
		useHomeStore();
	const days = useRoutineStore((state) => state.days);
	const exercises = useRoutineStore((state) => state.exercises);
	const lastDoneDayId = useRoutineStore((state) => state.lastDoneDayId);
	const routineLoaded = useRoutineStore((state) => state.loaded);
	const loadRoutine = useRoutineStore((state) => state.load);

	const [editingGoal, setEditingGoal] = useState(false);
	const [screen, setScreen] = useState<"home" | "routine">("home");
	const [chosenDayId, setChosenDayId] = useState<string>();
	const [choosing, setChoosing] = useState(false);

	useEffect(() => {
		load();
		loadRoutine();
	}, [load, loadRoutine]);

	if (!loaded || !routineLoaded) {
		return null;
	}

	if (screen === "routine") {
		return <RoutineScreen onBack={() => setScreen("home")} />;
	}

	const now = Date.now();
	const goal = goalForWeek(goalHistory, startOfWeek(now));

	if (goal === 0 || editingGoal) {
		return (
			<GoalPicker
				initial={goal > 0 ? goal : undefined}
				onConfirm={async (weeklyGoal) => {
					await chooseGoal(weeklyGoal);
					setEditingGoal(false);
				}}
				onCancel={goal > 0 ? () => setEditingGoal(false) : undefined}
			/>
		);
	}

	const streak = currentStreak(
		workoutStarts,
		(weekStart) => goalForWeek(goalHistory, weekStart),
		now,
	);
	const progress = weekProgress(workoutStarts, now);
	const planned =
		days.find((day) => day.id === chosenDayId) ??
		nextRoutineDay(days, lastDoneDayId);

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

			<section style={{ ...cardStyle, display: "grid", gap: 12 }}>
				{planned ? (
					<>
						<p style={mutedStyle}>Treino de hoje</p>
						<h2 style={titleStyle}>{planned.name}</h2>
						<p style={mutedStyle}>
							{namesForIds(planned.exerciseIds, exercises).join(", ")}
						</p>
						<button
							type="button"
							className="button"
							onClick={() => onStart(planned.name, planned.id)}
						>
							Iniciar treino
						</button>
						{days.length > 1 ? (
							<button
								type="button"
								className="button button-secondary"
								onClick={() => setChoosing(!choosing)}
							>
								Escolher outro dia
							</button>
						) : null}
						{choosing
							? days.map((day) => (
									<button
										key={day.id}
										type="button"
										className="button button-secondary"
										aria-pressed={day.id === planned.id}
										onClick={() => {
											setChosenDayId(day.id);
											setChoosing(false);
										}}
									>
										{day.name}
									</button>
								))
							: null}
					</>
				) : (
					<>
						<h2 style={titleStyle}>Monte sua ficha</h2>
						<p style={mutedStyle}>
							Cadastre os dias do seu treino e o app sugere qual é o de hoje.
						</p>
						<button
							type="button"
							className="button"
							onClick={() => setScreen("routine")}
						>
							Criar ficha
						</button>
					</>
				)}
			</section>

			<button
				type="button"
				className="button button-secondary"
				onClick={() => onStart("Treino livre")}
			>
				Treino livre
			</button>
			{days.length > 0 ? (
				<button
					type="button"
					className="button button-secondary"
					onClick={() => setScreen("routine")}
				>
					Editar ficha
				</button>
			) : null}
			<button
				type="button"
				className="button button-secondary"
				onClick={() => setEditingGoal(true)}
			>
				Alterar meta semanal
			</button>
		</div>
	);
}
