import { type FormEvent, useEffect, useState } from "react";
import { namesForIds } from "../domain/exerciseLines";
import { normalizeName } from "../domain/exerciseName";
import type { LastSession } from "../domain/lastSession";
import { elapsedMs, formatDuration } from "../domain/timer";
import { useNow } from "../hooks/useNow";
import { useRoutineStore } from "../state/routineStore";
import { useWorkoutStore } from "../state/workoutStore";
import { chipStyle } from "./styles";

const mutedStyle = { color: "var(--color-claro)" } as const;
const numberFormat = new Intl.NumberFormat("pt-BR");
const dateFormat = new Intl.DateTimeFormat("pt-BR", {
	day: "2-digit",
	month: "2-digit",
});
const fieldStyle = { display: "grid", gap: 4 } as const;
const prStyle = { color: "var(--color-destaque)" } as const;

const RIR_OPTIONS = [
	{ value: 0, label: "Falha" },
	{ value: 1, label: "1" },
	{ value: 2, label: "2" },
	{ value: 3, label: "3+" },
];

function rirLabel(value: number): string | undefined {
	return RIR_OPTIONS.find((option) => option.value === value)?.label;
}

function parseNumber(text: string): number {
	return Number(text.trim().replace(",", "."));
}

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

	const [warmup, setWarmup] = useState(false);
	const [exerciseName, setExerciseName] = useState("");
	const [weight, setWeight] = useState("");
	const [reps, setReps] = useState("");
	const [rir, setRir] = useState<number>();
	const [lastPR, setLastPR] = useState(false);
	const [error, setError] = useState("");
	const [last, setLast] = useState<LastSession>();

	const typedKey = normalizeName(exerciseName);
	const exerciseId = exercises.find(
		(exercise) => normalizeName(exercise.name) === typedKey,
	)?.id;

	useEffect(() => {
		loadRoutine();
	}, [loadRoutine]);

	useEffect(() => {
		let cancelled = false;

		if (exerciseId) {
			lastSessionFor(exerciseId).then((result) => {
				if (!cancelled) {
					setLast(result);
				}
			});
		} else {
			setLast(undefined);
		}

		return () => {
			cancelled = true;
		};
	}, [exerciseId, lastSessionFor]);

	if (!active) {
		return null;
	}

	const names = new Map(
		exercises.map((exercise) => [exercise.id, exercise.name] as const),
	);
	const day = days.find((item) => item.id === active.routineDayId);
	const todayNames = day ? namesForIds(day.exerciseIds, exercises) : [];
	const doneKeys = new Set(
		sets.map((workoutSet) =>
			normalizeName(names.get(workoutSet.exerciseId) ?? ""),
		),
	);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		try {
			const result = await addSet(
				exerciseName,
				parseNumber(weight),
				parseNumber(reps),
				warmup ? "warmup" : "work",
				rir,
			);

			setWarmup(false);
			setRir(undefined);
			setError("");
			setLastPR(result.isPR);
		} catch {
			setLastPR(false);
			setError("Informe o exercício, uma carga e repetições maiores que zero.");
		}
	}

	return (
		<main style={{ padding: 24 }}>
			<p style={{ color: "var(--color-claro)" }}>{active.title}</p>
			<p style={{ fontSize: 48 }}>
				{formatDuration(elapsedMs(active.startedAt, now))}
			</p>

			{todayNames.length > 0 ? (
				<section style={{ margin: "0 0 16px", maxWidth: 360 }}>
					<p style={{ ...mutedStyle, margin: "0 0 8px" }}>Exercícios de hoje</p>
					<div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
						{todayNames.map((name) => {
							const selected = normalizeName(name) === typedKey;
							const done = doneKeys.has(normalizeName(name));

							return (
								<button
									key={name}
									type="button"
									aria-pressed={selected}
									style={chipStyle(selected, done)}
									onClick={() => setExerciseName(name)}
								>
									{done ? `✓ ${name}` : name}
								</button>
							);
						})}
					</div>
				</section>
			) : null}

			<form
				onSubmit={handleSubmit}
				style={{ display: "grid", gap: 12, maxWidth: 360 }}
			>
				<label style={fieldStyle}>
					Exercício
					<input
						list="exercise-options"
						autoComplete="off"
						placeholder="Ex.: Supino reto (halteres)"
						value={exerciseName}
						onChange={(event) => setExerciseName(event.target.value)}
					/>
					<datalist id="exercise-options">
						{exercises.map((exercise) => (
							<option key={exercise.id} value={exercise.name} />
						))}
					</datalist>
				</label>

				{last ? (
					<p style={{ ...mutedStyle, margin: 0 }}>
						{`Última vez (${dateFormat.format(last.doneAt)}): ${numberFormat.format(last.topWeightKg)} kg × ${last.topReps} · ${last.setCount} ${last.setCount === 1 ? "série" : "séries"}`}
					</p>
				) : null}

				<label style={fieldStyle}>
					Carga (kg)
					<input
						inputMode="decimal"
						value={weight}
						onChange={(event) => setWeight(event.target.value)}
					/>
				</label>

				<label style={fieldStyle}>
					Repetições
					<input
						inputMode="numeric"
						value={reps}
						onChange={(event) => setReps(event.target.value)}
					/>
				</label>

				<fieldset style={{ ...fieldStyle, border: 0, padding: 0, margin: 0 }}>
					<legend style={{ padding: 0 }}>RIR (opcional)</legend>
					<div style={{ display: "flex", gap: 8, margin: "4px 0" }}>
						{RIR_OPTIONS.map((option) => (
							<button
								key={option.value}
								type="button"
								aria-pressed={rir === option.value}
								style={chipStyle(rir === option.value, false)}
								onClick={() =>
									setRir(rir === option.value ? undefined : option.value)
								}
							>
								{option.label}
							</button>
						))}
					</div>
					<span style={mutedStyle}>
						Quantas repetições ainda sobravam. Toque de novo para limpar.
					</span>
				</fieldset>

				<label style={{ display: "flex", alignItems: "center", gap: 8 }}>
					<input
						type="checkbox"
						checked={warmup}
						onChange={(event) => setWarmup(event.target.checked)}
					/>
					Série de aquecimento
				</label>

				<button type="submit" className="button">
					Registrar série
				</button>
			</form>

			{lastPR ? <p style={prStyle}>Novo PR!</p> : null}
			{error ? <p role="alert">{error}</p> : null}

			<ol>
				{sets.map((workoutSet) => {
					const name = names.get(workoutSet.exerciseId) ?? "Exercício";
					const load = numberFormat.format(workoutSet.weightKg);

					return (
						<li key={workoutSet.id}>
							{`${name}: ${load} kg × ${workoutSet.reps}`}
							{workoutSet.isPR ? <strong style={prStyle}> PR</strong> : null}
							{workoutSet.kind === "warmup" ? (
								<span style={mutedStyle}> aquecimento</span>
							) : null}
							{workoutSet.rir !== undefined ? (
								<span style={mutedStyle}> RIR {rirLabel(workoutSet.rir)}</span>
							) : null}
						</li>
					);
				})}
			</ol>

			<button
				type="button"
				className="button button-secondary"
				onClick={finish}
			>
				Finalizar treino
			</button>
		</main>
	);
}
