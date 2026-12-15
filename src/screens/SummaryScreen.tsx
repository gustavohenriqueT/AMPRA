import { formatDuration } from "../domain/timer";
import { useWorkoutStore } from "../state/workoutStore";

const numberFormat = new Intl.NumberFormat("pt-BR");
const displayFont = "var(--font-display)";
const mutedStyle = { color: "var(--color-claro)", margin: 0 } as const;
const bigNumber = {
	fontFamily: displayFont,
	fontSize: 52,
	fontWeight: 700,
	lineHeight: 1,
} as const;
const cardStyle = {
	background: "var(--color-surface)",
	border: "1px solid var(--color-border)",
	borderRadius: 14,
	padding: 14,
} as const;
const prCardStyle = {
	background: "var(--color-destaque)",
	color: "var(--color-escuro)",
	borderRadius: 16,
	padding: 16,
} as const;

export function SummaryScreen() {
	const finished = useWorkoutStore((state) => state.finished);
	const exercises = useWorkoutStore((state) => state.exercises);
	const dismiss = useWorkoutStore((state) => state.dismissSummary);

	if (!finished) {
		return null;
	}

	const { title, summary } = finished;
	const volume = numberFormat.format(summary.volumeKg);
	const exerciseLabel =
		summary.exerciseCount === 1 ? "exercício" : "exercícios";
	const names = new Map(
		exercises.map((exercise) => [exercise.id, exercise.name] as const),
	);

	return (
		<main style={{ padding: 24, display: "grid", gap: 16, maxWidth: 420 }}>
			<header>
				<p style={mutedStyle}>TREINO CONCLUÍDO</p>
				<h1
					style={{
						fontFamily: displayFont,
						fontSize: 44,
						fontWeight: 800,
						lineHeight: 1,
						margin: "6px 0 0",
					}}
				>
					{title}
				</h1>
			</header>

			<section>
				<p
					style={{
						fontFamily: displayFont,
						fontSize: 120,
						fontWeight: 800,
						lineHeight: 0.85,
						margin: 0,
					}}
				>
					{formatDuration(summary.durationMs)}
				</p>
				<p style={{ ...mutedStyle, marginTop: 8 }}>Duração do treino</p>
			</section>

			<section
				style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
			>
				<div style={cardStyle}>
					<p style={mutedStyle}>Volume</p>
					<p style={{ margin: "6px 0 0" }}>
						<span style={bigNumber}>{volume}</span>{" "}
						<span style={mutedStyle}>kg</span>
					</p>
				</div>

				<div style={cardStyle}>
					<p style={mutedStyle}>Séries</p>
					<p style={{ margin: "6px 0 0" }}>
						<span style={bigNumber}>{summary.setCount}</span>
					</p>
					<p style={{ ...mutedStyle, marginTop: 4 }}>
						{summary.exerciseCount} {exerciseLabel}
					</p>
				</div>
			</section>

			{summary.prs.map((pr) => {
				const name = names.get(pr.exerciseId) ?? "Exercício";
				const load = numberFormat.format(pr.weightKg);
				const estimate = numberFormat.format(Math.round(pr.oneRepMax));

				return (
					<section key={pr.exerciseId} style={prCardStyle}>
						<p style={{ margin: 0, fontWeight: 700 }}>NOVO PR</p>
						<p
							style={{
								fontFamily: displayFont,
								fontSize: 30,
								fontWeight: 700,
								margin: "4px 0",
							}}
						>
							{name}
						</p>
						<p style={{ margin: 0 }}>
							{`${load} kg × ${pr.reps} · 1RM estimado ${estimate} kg`}
						</p>
					</section>
				);
			})}

			<button type="button" className="button" onClick={dismiss}>
				Fechar
			</button>
		</main>
	);
}
