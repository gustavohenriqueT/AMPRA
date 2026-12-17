import { useState } from "react";
import { MAX_WEEKLY_GOAL, MIN_WEEKLY_GOAL } from "../domain/goals";

const DEFAULT_GOAL = 3;

const OPTIONS = Array.from(
	{ length: MAX_WEEKLY_GOAL - MIN_WEEKLY_GOAL + 1 },
	(_, index) => MIN_WEEKLY_GOAL + index,
);

type Props = {
	initial?: number;
	onConfirm: (weeklyGoal: number) => Promise<void>;
	onCancel?: () => void;
};

export function GoalPicker({
	initial = DEFAULT_GOAL,
	onConfirm,
	onCancel,
}: Props) {
	const [selected, setSelected] = useState(initial);

	return (
		<div style={{ padding: 24, display: "grid", gap: 20 }}>
			<h1
				style={{
					fontFamily: "var(--font-display)",
					fontSize: 36,
					margin: 0,
				}}
			>
				Quantos treinos por semana?
			</h1>
			<p style={{ color: "var(--color-claro)", margin: 0 }}>
				Você pode mudar depois. A mudança vale a partir desta semana.
			</p>

			<div
				style={{
					display: "grid",
					gridTemplateColumns: "repeat(7, 1fr)",
					gap: 8,
				}}
			>
				{OPTIONS.map((option) => (
					<button
						key={option}
						type="button"
						className={
							option === selected ? "button" : "button button-secondary"
						}
						aria-pressed={option === selected}
						style={{
							padding: 0,
							fontFamily: "var(--font-display)",
							fontSize: 24,
						}}
						onClick={() => setSelected(option)}
					>
						{option}
					</button>
				))}
			</div>

			<button
				type="button"
				className="button"
				onClick={() => onConfirm(selected)}
			>
				Confirmar meta
			</button>

			{onCancel ? (
				<button
					type="button"
					className="button button-secondary"
					onClick={onCancel}
				>
					Cancelar
				</button>
			) : null}
		</div>
	);
}
