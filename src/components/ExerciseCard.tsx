import { useState } from "react";
import type { WorkoutSet } from "../data/types";
import { formatInput, parseNumber } from "../domain/numberInput";
import type { SetKind } from "../domain/types";
import { draftEntry, type Entry } from "../domain/workoutPlan";

const numberFormat = new Intl.NumberFormat("pt-BR");

const RIR_OPTIONS = [0, 1, 2, 3];
const ROW =
	"grid grid-cols-[36px_minmax(0,1fr)_72px_56px_36px] items-center gap-2 text-center";
const FIELD =
	"h-[38px] w-full rounded-lg border-[1.5px] border-claro bg-escuro text-center text-[17px] font-semibold text-texto outline-none focus:border-texto";

function CheckIcon() {
	return (
		<svg
			width="16"
			height="16"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="3"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d="M5 12l5 5 9-10" />
		</svg>
	);
}

function previousLabel(entry: Entry | undefined): string {
	return entry ? `${numberFormat.format(entry.weightKg)} × ${entry.reps}` : "–";
}

type Props = {
	name: string;
	subtitle?: string;
	sets: WorkoutSet[];
	previous: Entry[];
	onRegister: (
		weightKg: number,
		reps: number,
		kind: SetKind,
		rir?: number,
	) => Promise<void>;
};

export function ExerciseCard({
	name,
	subtitle,
	sets,
	previous,
	onRegister,
}: Props) {
	const [weight, setWeight] = useState<string>();
	const [reps, setReps] = useState<string>();
	const [warmup, setWarmup] = useState(false);
	const [rir, setRir] = useState<number>();
	const [error, setError] = useState("");

	const rows: { workoutSet: WorkoutSet; label: string; before?: Entry }[] = [];
	let workNumber = 0;

	for (const workoutSet of sets) {
		const isWarmup = workoutSet.kind === "warmup";

		if (!isWarmup) {
			workNumber += 1;
		}

		rows.push({
			workoutSet,
			label: isWarmup ? "A" : String(workNumber),
			before: isWarmup ? undefined : previous[workNumber - 1],
		});
	}

	const draft = draftEntry(sets, previous);
	const weightValue = weight ?? (draft ? formatInput(draft.weightKg) : "");
	const repsValue = reps ?? (draft ? String(draft.reps) : "");

	async function handleRegister() {
		try {
			await onRegister(
				parseNumber(weightValue),
				parseNumber(repsValue),
				warmup ? "warmup" : "work",
				warmup ? undefined : rir,
			);

			setWeight(undefined);
			setReps(undefined);
			setWarmup(false);
			setRir(undefined);
			setError("");
		} catch {
			setError("Informe uma carga e repetições maiores que zero.");
		}
	}

	return (
		<section className="flex flex-col gap-3 rounded-2xl border border-borda bg-surface p-4">
			<div>
				<h2 className="text-xl font-semibold leading-tight">{name}</h2>
				{subtitle ? (
					<p className="mt-0.5 text-[13px] text-claro">{subtitle}</p>
				) : null}
			</div>

			<div
				className={`${ROW} text-[11px] font-semibold tracking-[0.08em] text-claro`}
			>
				<span>SÉRIE</span>
				<span className="text-left">ANTERIOR</span>
				<span>KG</span>
				<span>REPS</span>
				<span />
			</div>

			<div className="flex flex-col gap-1.5">
				{rows.map(({ workoutSet, label, before }) => (
					<div
						key={workoutSet.id}
						className={`${ROW} h-12 rounded-[10px] ${
							workoutSet.kind === "warmup" ? "bg-escuro" : "bg-principal/20"
						}`}
					>
						<span
							className={`text-[15px] font-semibold ${
								workoutSet.kind === "warmup" ? "text-claro" : ""
							}`}
						>
							{label}
						</span>
						<span className="flex flex-col text-left leading-tight">
							<span className="text-[13px] text-claro">
								{previousLabel(before)}
							</span>
							{workoutSet.rir === undefined ? null : (
								<span className="text-[11px] text-claro/70">
									RIR {workoutSet.rir === 3 ? "3+" : workoutSet.rir}
								</span>
							)}
						</span>
						<span className="text-[17px] font-semibold">
							{numberFormat.format(workoutSet.weightKg)}
						</span>
						<span className="text-[17px] font-semibold">{workoutSet.reps}</span>
						<span
							role="img"
							aria-label={
								workoutSet.isPR
									? "Série concluída com novo PR"
									: "Série concluída"
							}
							className={`mx-auto flex size-8 items-center justify-center rounded-full ${
								workoutSet.isPR
									? "bg-destaque text-escuro"
									: "bg-principal text-white"
							}`}
						>
							<CheckIcon />
						</span>
					</div>
				))}

				<div className={`${ROW} h-12`}>
					<span
						className={`text-[15px] font-semibold ${warmup ? "text-claro" : ""}`}
					>
						{warmup ? "A" : workNumber + 1}
					</span>
					<span className="text-left text-[13px] text-claro">
						{previousLabel(warmup ? undefined : previous[workNumber])}
					</span>
					<input
						aria-label="Carga em quilos"
						inputMode="decimal"
						className={FIELD}
						value={weightValue}
						onChange={(event) => setWeight(event.target.value)}
					/>
					<input
						aria-label="Repetições"
						inputMode="numeric"
						className={FIELD}
						value={repsValue}
						onChange={(event) => setReps(event.target.value)}
					/>
					<button
						type="button"
						aria-label="Registrar série"
						onClick={handleRegister}
						className="mx-auto flex size-8 items-center justify-center rounded-full border-2 border-claro text-claro active:scale-90 active:bg-principal active:text-white"
					>
						<CheckIcon />
					</button>
				</div>
			</div>

			<div className="flex flex-wrap items-center gap-2">
				{warmup ? (
					<span className="text-[13px] text-claro">Não conta no volume</span>
				) : (
					<div className="flex items-center gap-1.5">
						<span className="mr-1 text-[13px] font-semibold text-claro">
							RIR
						</span>
						{RIR_OPTIONS.map((option) => (
							<button
								key={option}
								type="button"
								aria-pressed={rir === option}
								onClick={() => setRir(rir === option ? undefined : option)}
								className={`h-9 w-10 rounded-full border text-sm font-semibold ${
									rir === option
										? "border-principal bg-principal text-white"
										: "border-borda bg-escuro text-claro"
								}`}
							>
								{option === 3 ? "3+" : option}
							</button>
						))}
					</div>
				)}

				<button
					type="button"
					aria-pressed={warmup}
					onClick={() => setWarmup(!warmup)}
					className={`ml-auto flex h-9 items-center gap-1.5 rounded-full border pl-1.5 pr-3 text-[13px] font-semibold ${
						warmup
							? "border-claro bg-claro text-escuro"
							: "border-borda bg-escuro text-claro"
					}`}
				>
					<span
						className={`flex size-6 items-center justify-center rounded-full text-[11px] ${
							warmup ? "bg-escuro text-claro" : "bg-surface"
						}`}
					>
						A
					</span>
					Aquecimento
				</button>
			</div>

			{error ? (
				<p role="alert" className="text-sm">
					{error}
				</p>
			) : null}
		</section>
	);
}
