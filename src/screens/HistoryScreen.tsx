import { useEffect } from "react";
import { HistoryCard } from "../components/HistoryCard";
import { useHistoryStore } from "../state/historyStore";

type Props = {
	onBack: () => void;
};

export function HistoryScreen({ onBack }: Props) {
	const items = useHistoryStore((state) => state.items);
	const loaded = useHistoryStore((state) => state.loaded);
	const load = useHistoryStore((state) => state.load);

	useEffect(() => {
		load();
	}, [load]);

	if (!loaded) {
		return null;
	}

	return (
		<div className="grid gap-3.5 px-5 pb-6 pt-4 text-texto">
			<header className="mt-2.5 flex items-center gap-1">
				<button
					type="button"
					aria-label="Voltar"
					onClick={onBack}
					className="-ml-2 p-2 text-claro"
				>
					<svg
						viewBox="0 0 24 24"
						width="24"
						height="24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d="M15 6l-6 6 6 6" />
					</svg>
				</button>
				<h1 className="font-display text-[44px] font-extrabold leading-none">
					Histórico
				</h1>
			</header>

			{items.length === 0 ? (
				<p className="text-sm text-claro">
					Seus treinos finalizados aparecem aqui.
				</p>
			) : (
				<ul className="grid gap-3">
					{items.map((item) => (
						<HistoryCard key={item.id} item={item} />
					))}
				</ul>
			)}
		</div>
	);
}
