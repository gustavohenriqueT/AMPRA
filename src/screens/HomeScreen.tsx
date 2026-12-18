import { useEffect, useState } from "react";
import { APP_NAME } from "../app/config";
import { BARBELL, FLAME, PathIcon, PLAY } from "../components/icons";
import { Logo } from "../components/Logo";
import { shortDateLabel } from "../domain/dateLabel";
import { goalForWeek } from "../domain/goals";
import { nextRoutineDay } from "../domain/routine";
import { currentStreak } from "../domain/streak";
import { formatKg, volumeCaption } from "../domain/volumeCaption";
import { compareWeeks } from "../domain/weeklyVolume";
import { weekProgress } from "../domain/weekProgress";
import { startOfWeek } from "../domain/weeks";
import { useHomeStore } from "../state/homeStore";
import { useRoutineStore } from "../state/routineStore";
import { useVolumeStore } from "../state/volumeStore";
import { GoalPicker } from "./GoalPicker";

const CARD = "rounded-2xl border border-borda bg-surface p-4";
const LABEL = "text-xs font-semibold tracking-[0.14em] text-claro";
const LINK = "h-10 px-1 text-sm font-medium text-claro";

const DAYS = [
	{ short: "S", name: "segunda" },
	{ short: "T", name: "terça" },
	{ short: "Q", name: "quarta" },
	{ short: "Q", name: "quinta" },
	{ short: "S", name: "sexta" },
	{ short: "S", name: "sábado" },
	{ short: "D", name: "domingo" },
];

function dayClass(done: boolean, today: boolean): string {
	if (done) {
		return "bg-claro text-escuro";
	}

	if (today) {
		return "border-2 border-claro";
	}

	return "bg-borda";
}

function CheckIcon() {
	return (
		<svg
			width="14"
			height="14"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="3.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d="M5 12l5 5 9-10" />
		</svg>
	);
}

type Props = {
	onStart: (title: string, routineDayId?: string) => void;
	onOpenRoutine: () => void;
};

export function HomeScreen({ onStart, onOpenRoutine }: Props) {
	const { goalHistory, workoutStarts, loaded, load, chooseGoal } =
		useHomeStore();
	const days = useRoutineStore((state) => state.days);
	const lastDoneDayId = useRoutineStore((state) => state.lastDoneDayId);
	const routineLoaded = useRoutineStore((state) => state.loaded);
	const loadRoutine = useRoutineStore((state) => state.load);
	const volumes = useVolumeStore((state) => state.volumes);
	const volumeLoaded = useVolumeStore((state) => state.loaded);
	const loadVolumes = useVolumeStore((state) => state.load);

	const [chosenDayId, setChosenDayId] = useState<string>();
	const [choosing, setChoosing] = useState(false);

	useEffect(() => {
		load();
		loadRoutine();
		loadVolumes();
	}, [load, loadRoutine, loadVolumes]);

	if (!loaded || !routineLoaded || !volumeLoaded) {
		return null;
	}

	const now = Date.now();
	const goal = goalForWeek(goalHistory, startOfWeek(now));

	if (goal === 0) {
		return (
			<GoalPicker
				onConfirm={async (weeklyGoal) => {
					await chooseGoal(weeklyGoal);
				}}
			/>
		);
	}

	const streak = currentStreak(
		workoutStarts,
		(weekStart) => goalForWeek(goalHistory, weekStart),
		now,
	);
	const progress = weekProgress(workoutStarts, now);
	const remaining = Math.max(goal - progress.count, 0);
	const planned =
		days.find((day) => day.id === chosenDayId) ??
		nextRoutineDay(days, lastDoneDayId);
	const exerciseCount = planned?.exerciseIds.length ?? 0;
	const comparison = compareWeeks(volumes, now);
	const barPercent = Math.round(Math.min(comparison.progress ?? 0, 1) * 100);

	const freeWorkout = (
		<button
			type="button"
			className={LINK}
			onClick={() => onStart("Treino livre")}
		>
			Treino livre
		</button>
	);

	return (
		<div className="flex flex-col gap-3.5 px-5 pb-6 pt-4 text-texto">
			<header className="flex items-center justify-between">
				<div className="flex items-center gap-2">
					<Logo />
					<span className="font-display text-lg font-bold uppercase tracking-[0.22em]">
						{APP_NAME}
					</span>
				</div>
				<span className="text-xs font-semibold tracking-[0.14em] text-claro">
					{shortDateLabel(now)}
				</span>
			</header>

			<h1 className="mt-1.5 font-display text-[44px] font-extrabold leading-none">
				Pronto para treinar?
			</h1>

			<section className={CARD}>
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2.5">
						<div className="flex size-8 items-center justify-center rounded-[10px] border border-borda bg-escuro text-destaque">
							<PathIcon path={FLAME} size={18} />
						</div>
						<p className="text-[13px] text-claro">Streak semanal</p>
					</div>
					<p className="flex items-baseline gap-1.5">
						<span className="font-display text-[44px] font-extrabold leading-none text-destaque">
							{streak}
						</span>
						<span className="text-sm font-medium text-claro">
							{streak === 1 ? "semana" : "semanas"}
						</span>
					</p>
				</div>

				<div className="mt-3.5 flex justify-between">
					{DAYS.map((day, index) => {
						const done = progress.days[index] === true;
						const today = index === progress.todayIndex;

						return (
							<div
								key={day.name}
								className="flex flex-col items-center gap-1.5"
							>
								<div
									role="img"
									aria-label={`${day.name}: ${done ? "treinou" : "sem treino"}`}
									className={`flex size-[34px] items-center justify-center rounded-full ${dayClass(done, today)}`}
								>
									{done ? <CheckIcon /> : null}
								</div>
								<span className="text-xs text-claro">{day.short}</span>
							</div>
						);
					})}
				</div>

				<p className="mt-3.5 text-[13px] text-claro">
					{progress.count} de {goal} {goal === 1 ? "treino" : "treinos"} esta
					semana ·{" "}
					{remaining > 0
						? `falta ${remaining} para bater a meta`
						: "meta da semana batida"}
				</p>
			</section>

			<section className={CARD}>
				{planned ? (
					<>
						<p className={LABEL}>TREINO DE HOJE</p>
						<h2 className="mt-1.5 font-display text-[32px] font-bold leading-[1.1]">
							{planned.name}
						</h2>
						<p className="mt-1 text-sm text-claro">
							{exerciseCount} {exerciseCount === 1 ? "exercício" : "exercícios"}
						</p>
						<button
							type="button"
							onClick={() => onStart(planned.name, planned.id)}
							className="mt-3.5 flex h-[54px] w-full items-center justify-center gap-2 rounded-[14px] border border-claro/50 bg-principal text-base font-semibold text-white active:scale-[0.98]"
						>
							<PathIcon path={PLAY} size={18} />
							Iniciar treino
						</button>
						<div className="mt-2 flex justify-center gap-6">
							{days.length > 1 ? (
								<button
									type="button"
									aria-expanded={choosing}
									className={LINK}
									onClick={() => setChoosing(!choosing)}
								>
									Escolher outro dia
								</button>
							) : null}
							{freeWorkout}
						</div>
						{choosing ? (
							<div className="mt-2 flex flex-wrap justify-center gap-2">
								{days.map((day) => (
									<button
										key={day.id}
										type="button"
										aria-pressed={day.id === planned.id}
										onClick={() => {
											setChosenDayId(day.id);
											setChoosing(false);
										}}
										className={`h-9 rounded-full border px-3.5 text-sm font-semibold ${
											day.id === planned.id
												? "border-principal bg-principal text-white"
												: "border-borda bg-escuro text-claro"
										}`}
									>
										{day.name}
									</button>
								))}
							</div>
						) : null}
					</>
				) : (
					<>
						<h2 className="font-display text-[32px] font-bold leading-[1.1]">
							Monte sua ficha
						</h2>
						<p className="mt-1 text-sm text-claro">
							Cadastre os dias do seu treino e o app sugere qual é o de hoje.
						</p>
						<button
							type="button"
							onClick={onOpenRoutine}
							className="mt-3.5 h-[54px] w-full rounded-[14px] border border-claro/50 bg-principal text-base font-semibold text-white active:scale-[0.98]"
						>
							Criar ficha
						</button>
						<div className="mt-2 flex justify-center">{freeWorkout}</div>
					</>
				)}
			</section>

			<section className={CARD}>
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2.5">
						<div className="flex size-8 items-center justify-center rounded-[10px] border border-borda bg-escuro text-claro">
							<PathIcon path={BARBELL} size={18} />
						</div>
						<p className="text-[13px] text-claro">Volume da semana</p>
					</div>
					{comparison.previousKg > 0 ? (
						<p className="text-xs text-claro">
							Semana passada: {formatKg(comparison.previousKg)} kg
						</p>
					) : null}
				</div>

				<p className="mt-4 flex items-baseline gap-1.5">
					<span className="font-display text-[56px] font-bold leading-none text-white">
						{formatKg(comparison.currentKg)}
					</span>
					<span className="text-sm font-medium text-claro">kg</span>
				</p>

				{comparison.progress === undefined ? null : (
					<div
						aria-hidden="true"
						className="mt-2.5 h-2.5 rounded-[5px] bg-borda"
					>
						<div
							className="h-2.5 rounded-[5px] bg-claro"
							style={{ width: `${barPercent}%` }}
						/>
					</div>
				)}

				<p className="mt-2 text-xs text-claro">{volumeCaption(comparison)}</p>
			</section>
		</div>
	);
}
