import { type FormEvent, useState } from "react";
import { elapsedMs, formatDuration } from "../domain/timer";
import { useNow } from "../hooks/useNow";
import { useWorkoutStore } from "../state/workoutStore";

const mutedStyle = { color: "var(--color-claro)" } as const;
const numberFormat = new Intl.NumberFormat("pt-BR");
const fieldStyle = { display: "grid", gap: 4 } as const;
const prStyle = { color: "var(--color-destaque)" } as const;

function parseNumber(text: string): number {
	return Number(text.trim().replace(",", "."));
}

export function WorkoutScreen() {
	const active = useWorkoutStore((state) => state.active);
	const sets = useWorkoutStore((state) => state.sets);
	const exercises = useWorkoutStore((state) => state.exercises);
	const addSet = useWorkoutStore((state) => state.addSet);
	const finish = useWorkoutStore((state) => state.finish);
	const now = useNow();

	const [warmup, setWarmup] = useState(false);
	const [exerciseName, setExerciseName] = useState("");
	const [weight, setWeight] = useState("");
	const [reps, setReps] = useState("");
	const [lastPR, setLastPR] = useState(false);
	const [error, setError] = useState("");

	if (!active) {
		return null;
	}

	const names = new Map(
		exercises.map((exercise) => [exercise.id, exercise.name] as const),
	);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		try {
			const result = await addSet(
				exerciseName,
				parseNumber(weight),
				parseNumber(reps),
				warmup ? "warmup" : "work",
			);

			setWarmup(false);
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
