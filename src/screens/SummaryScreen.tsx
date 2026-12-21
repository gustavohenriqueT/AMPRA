import { useEffect, useState } from "react";
import { CloseButton } from "../components/CloseButton";
import {
	BARBELL,
	FLAME,
	PathIcon,
	STACK,
	TIMER,
	TROPHY,
} from "../components/icons";
import { shortDateLabel, workoutDateLabel } from "../domain/dateLabel";
import { goalForWeek } from "../domain/goals";
import { currentStreak } from "../domain/streak";
import { streakBars } from "../domain/streakBars";
import { formatDuration } from "../domain/timer";
import { formatKg } from "../domain/volumeCaption";
import { weekGoalLabel } from "../domain/weekGoalLabel";
import { weekProgress } from "../domain/weekProgress";
import { startOfWeek } from "../domain/weeks";
import type { ShareCardData } from "../share/renderShareCard";
import { useHomeStore } from "../state/homeStore";
import { useWorkoutStore } from "../state/workoutStore";
import { ShareScreen } from "./ShareScreen";

const numberFormat = new Intl.NumberFormat("pt-BR");
const STAT = "rounded-[14px] border border-borda bg-surface p-3.5";

export function SummaryScreen() {
	const finished = useWorkoutStore((state) => state.finished);
	const exercises = useWorkoutStore((state) => state.exercises);
	const dismiss = useWorkoutStore((state) => state.dismissSummary);
	const goalHistory = useHomeStore((state) => state.goalHistory);
	const workoutStarts = useHomeStore((state) => state.workoutStarts);
	const loadHome = useHomeStore((state) => state.load);
	const [fresh, setFresh] = useState(false);
	const [shareData, setShareData] = useState<ShareCardData>();

	useEffect(() => {
		let cancelled = false;

		loadHome().then(() => {
			if (!cancelled) {
				setFresh(true);
			}
		});

		return () => {
			cancelled = true;
		};
	}, [loadHome]);

	if (!finished) {
		return null;
	}

	const { title, summary } = finished;
	const now = Date.now();
	const goal = goalForWeek(goalHistory, startOfWeek(now));
	const streak = currentStreak(
		workoutStarts,
		(weekStart) => goalForWeek(goalHistory, weekStart),
		now,
	);
	const progress = weekProgress(workoutStarts, now);
	const exerciseLabel =
		summary.exerciseCount === 1 ? "exercício" : "exercícios";
	const names = new Map(
		exercises.map((exercise) => [exercise.id, exercise.name] as const),
	);

	function openShare() {
		const [firstPr] = summary.prs;
		let prLabel: string | undefined;
		if (firstPr) {
			const prName = names.get(firstPr.exerciseId) ?? "Exercício";
			const prLoad = numberFormat.format(firstPr.weightKg);
			const extra = summary.prs.length - 1;
			const more = extra > 0 ? ` +${extra}` : "";
			prLabel = `NOVO PR · ${prName} ${prLoad} kg${more}`;
		}

		const showStreak = fresh && goal > 0 && streak > 0;
		const weeksWord = streak === 1 ? "semana seguida" : "semanas seguidas";
		const streakLabel = showStreak ? `${streak} ${weeksWord}` : undefined;

		setShareData({
			title,
			dateLabel: shortDateLabel(now),
			duration: formatDuration(summary.durationMs),
			volume: formatKg(summary.volumeKg),
			sets: String(summary.setCount),
			prLabel,
			streakLabel,
		});
	}

	return (
		<>
			<main className="flex min-h-dvh flex-col gap-3.5 px-5 pb-6 pt-4 text-texto">
				<header className="flex items-start justify-between">
					<div>
						<p className="mt-3 text-xs font-semibold tracking-[0.14em] text-claro">
							TREINO CONCLUÍDO
						</p>
						<h1 className="mt-1.5 font-display text-[44px] font-extrabold leading-none">
							{title}
						</h1>
						<p className="mt-1.5 text-sm text-claro">{workoutDateLabel(now)}</p>
					</div>
					<CloseButton onClick={dismiss} />
				</header>

				<section>
					<p className="font-display text-[120px] font-extrabold leading-[0.85] tracking-tight">
						{formatDuration(summary.durationMs)}
					</p>
					<p className="mt-3 flex items-center gap-2 text-[13px] text-claro">
						<PathIcon path={TIMER} size={18} />
						Duração do treino
					</p>
				</section>

				<section className="grid grid-cols-2 gap-2.5">
					<div className={STAT}>
						<p className="flex items-center gap-2 text-xs text-claro">
							<PathIcon path={BARBELL} size={18} />
							Volume
						</p>
						<p className="mt-2 flex items-baseline gap-1.5">
							<span className="font-display text-[44px] font-bold leading-none text-white">
								{formatKg(summary.volumeKg)}
							</span>
							<span className="text-sm font-medium text-claro">kg</span>
						</p>
					</div>

					<div className={STAT}>
						<p className="flex items-center gap-2 text-xs text-claro">
							<PathIcon path={STACK} size={18} />
							Séries
						</p>
						<p className="mt-2 font-display text-[44px] font-bold leading-none text-white">
							{summary.setCount}
						</p>
						<p className="mt-1 text-xs text-claro">
							{summary.exerciseCount} {exerciseLabel}
						</p>
					</div>
				</section>

				{summary.prs.map((pr) => {
					const name = names.get(pr.exerciseId) ?? "Exercício";
					const load = numberFormat.format(pr.weightKg);
					const estimate = numberFormat.format(Math.round(pr.oneRepMax));

					return (
						<section
							key={pr.exerciseId}
							className="rounded-2xl bg-destaque p-4 text-escuro"
						>
							<p className="flex items-center gap-2 text-xs font-bold tracking-[0.14em]">
								<PathIcon path={TROPHY} size={20} />
								NOVO PR
							</p>
							<p className="mt-1 font-display text-[30px] font-bold leading-[1.1]">
								{name}
							</p>
							<p className="mt-1 text-sm font-medium">
								{`${load} kg × ${pr.reps} · 1RM estimado ${estimate} kg`}
							</p>
						</section>
					);
				})}

				{fresh && goal > 0 ? (
					<section className="rounded-2xl border border-borda bg-surface p-4">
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

						<div className="mt-3.5 flex gap-1.5">
							{streakBars(streak).map((bar) => (
								<div
									key={bar.weeksAgo}
									className={`h-2.5 flex-1 rounded-[5px] ${
										bar.filled ? "bg-destaque" : "bg-borda"
									}`}
								/>
							))}
						</div>

						<p className="mt-3 text-[13px] text-claro">
							{weekGoalLabel(progress.count, goal)}
						</p>
					</section>
				) : null}

				<button
					type="button"
					onClick={openShare}
					className="mt-auto h-[54px] rounded-[14px] border border-claro/50 bg-principal text-base font-semibold text-white active:scale-[0.98]"
				>
					Compartilhar
				</button>
			</main>

			{shareData ? (
				<ShareScreen data={shareData} onClose={() => setShareData(undefined)} />
			) : null}
		</>
	);
}
