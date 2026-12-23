import { historyCountLabel } from "../domain/historyLabels";

type Props = {
	count: number;
	onClick: () => void;
};

export function HistoryLink({ count, onClick }: Props) {
	return (
		<button
			type="button"
			onClick={onClick}
			className="flex items-center justify-between gap-3 rounded-[18px] border border-borda bg-surface px-4 py-3.5 text-left"
		>
			<span>
				<span className="block text-base font-semibold text-texto">
					Histórico de treinos
				</span>
				<span className="block text-sm text-claro">
					{historyCountLabel(count)}
				</span>
			</span>
			<svg
				viewBox="0 0 24 24"
				width="24"
				height="24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
				className="shrink-0 text-claro"
				aria-hidden="true"
			>
				<path d="M9 6l6 6-6 6" />
			</svg>
		</button>
	);
}
