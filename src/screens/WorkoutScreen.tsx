import { useEffect, useState } from "react";
import { ExerciseCard } from "../components/ExerciseCard";
import { ExercisePicker } from "../components/ExercisePicker";
import { namesForIds } from "../domain/exerciseLines";
import { normalizeName } from "../domain/exerciseName";
import { elapsedMs, formatDuration } from "../domain/timer";
import type { SetKind } from "../domain/types";
import { workingSets } from "../domain/workingSets";
import {
	type Entry,
	nextExercise,
	workoutExercises,
} from "../domain/workoutPlan";
import { useNow } from "../hooks/useNow";
import { useRoutineStore } from "../state/routineStore";
import { useWorkoutStore } from "../state/workoutStore";

export function WorkoutScreen() {
	const active = useWorkoutStore((state) => state.active);
	const sets = useWorkoutStore((state) => state.sets);
	const exercises = useWorkoutStore((state) => state.exercises);
	const addSet = useWorkoutStore((state) => state.addSet);
	const finish = useWorkoutStore((state) => state.finish);
	const lastSessionFor = useWorkoutStore((state) => state.lastSessionFor);
	const days = useRoutineStore((state) => state.days);
	const loadRoutine = useRoutineStore((state) => state.load);
	const now = useNow();

	const [added, setAdded] = useState<string[]>([]);
	const [chosen, setChosen] = useState<string>();
	const [picking, setPicking] = useState(false);
	const [previous, setPrevious] = useState<Entry[]>([]);

	const names = new Map(
		exercises.map((exercise) => [exercise.id, exercise.name] as const),
	);
	const nameOf = (exerciseId: string) => names.get(exerciseId) ?? "";
	const day = days.find((item) => item.id === active?.routineDayId);
	const planned = day ? namesForIds(day.exerciseIds, exercises) : [];
	const doneNames = sets.map((workoutSet) => nameOf(workoutSet.exerciseId));
	const order = workoutExercises(planned, doneNames, added);
	const doneKeys = new Set(doneNames.map((name) => normalizeName(name)));
	const lastSetName =
		sets.length > 0 ? doneNames[doneNames.length - 1] : undefined;
	const current = chosen ?? lastSetName ?? order[0];
	const currentKey = current === undefined ? "" : normalizeName(current);
	const currentExercise = exercises.find(
		(exercise) => normalizeName(exercise.name) === currentKey,
	);
	const currentId = currentExercise?.id;

	useEffect(() => {
		loadRoutine();
	}, [loadRoutine]);

	useEffect(() => {
		let cancelled = false;

		if (currentId) {
			lastSessionFor(currentId).then((result) => {
				if (!cancelled) {
					setPrevious(result?.sets ?? []);
				}
			});
		} else {
			setPrevious([]);
		}

		return () => {
			cancelled = true;
		};
	}, [currentId, lastSessionFor]);

	if (!active) {
		return null;
	}

	const currentSets = sets.filter(
		(workoutSet) => normalizeName(nameOf(workoutSet.exerciseId)) === currentKey,
	);
	const upNext = current ? nextExercise(order, current, doneKeys) : undefined;
	const lastDoneAt = sets.reduce(
		(latest, workoutSet) => Math.max(latest, workoutSet.doneAt),
		0,
	);
	const rest =
		sets.length > 0 ? formatDuration(elapsedMs(lastDoneAt, now)) : undefined;
	const subtitle =
		currentExercise && currentExercise.muscleGroup !== "Outros"
			? currentExercise.muscleGroup
			: undefined;

	async function register(
		weightKg: number,
		reps: number,
		kind: SetKind,
		rir?: number,
	) {
		if (current) {
			await addSet(current, weightKg, reps, kind, rir);
		}
	}

	function pick(name: string) {
		setAdded((list) => [...list, name]);
		setChosen(name);
		setPicking(false);
	}

	return (
		<main className="flex min-h-dvh flex-col gap-3.5 px-5 pb-6 pt-4 text-texto">
			<p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-claro">
				{active.title}
			</p>

			<div>
				<p className="font-display text-[88px] font-extrabold leading-[0.9] tracking-tight">
					{formatDuration(elapsedMs(active.startedAt, now))}
				</p>
				<p className="mt-2 text-[13px] text-claro">Tempo de treino</p>
			</div>

			{current ? (
				<div className="flex items-center gap-3">
					{rest ? (
						<span className="rounded-full border border-claro/50 bg-principal px-3.5 py-2 text-sm font-semibold text-white">
							Descanso {rest}
						</span>
					) : null}
					<span className="text-[13px] text-claro">
						Série {workingSets(currentSets).length + 1}
					</span>
				</div>
			) : null}

			{current ? (
				<ExerciseCard
					key={currentKey}
					name={current}
					subtitle={subtitle}
					sets={currentSets}
					previous={previous}
					onRegister={register}
				/>
			) : (
				<section className="rounded-2xl border border-borda bg-surface p-6 text-center">
					<p className="font-display text-3xl font-bold">
						Qual exercício agora?
					</p>
					<p className="mt-1 text-sm text-claro">
						Escolha o primeiro exercício do treino.
					</p>
				</section>
			)}

			{upNext ? (
				<button
					type="button"
					onClick={() => setChosen(upNext)}
					className="flex items-baseline gap-2.5 px-1 text-left"
				>
					<span className="text-xs font-semibold tracking-widest text-claro">
						A SEGUIR
					</span>
					<span className="text-[15px] font-medium">{upNext}</span>
				</button>
			) : null}

			<button
				type="button"
				onClick={() => setPicking(true)}
				className="h-11 rounded-[10px] border border-dashed border-borda text-sm font-medium text-claro"
			>
				{current ? "+ Exercício" : "Escolher exercício"}
			</button>

			<button
				type="button"
				onClick={finish}
				className="mt-auto h-[54px] rounded-[14px] border border-claro/50 bg-principal text-base font-semibold text-white active:scale-[0.98]"
			>
				Finalizar treino
			</button>

			{picking ? (
				<ExercisePicker
					exercises={exercises}
					onPick={pick}
					onClose={() => setPicking(false)}
				/>
			) : null}
		</main>
	);
}
