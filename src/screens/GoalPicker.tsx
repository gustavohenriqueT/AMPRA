import { useState } from "react";
import { Button } from "../components/Button";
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
		<div className="grid gap-5 px-5 py-6 text-texto">
			<h1 className="font-display text-4xl font-bold leading-none">
				Quantos treinos por semana?
			</h1>
			<p className="text-claro">
				Você pode mudar depois. A mudança vale a partir desta semana.
			</p>

			<div className="grid grid-cols-7 gap-2">
				{OPTIONS.map((option) => (
					<button
						key={option}
						type="button"
						aria-pressed={option === selected}
						onClick={() => setSelected(option)}
						className={`h-[54px] rounded-[14px] border font-display text-2xl font-bold active:scale-[0.98] ${
							option === selected
								? "border-claro/50 bg-principal text-white"
								: "border-borda bg-surface text-texto"
						}`}
					>
						{option}
					</button>
				))}
			</div>

			<Button onClick={() => onConfirm(selected)}>Confirmar meta</Button>

			{onCancel ? (
				<Button variant="secondary" onClick={onCancel}>
					Cancelar
				</Button>
			) : null}
		</div>
	);
}
