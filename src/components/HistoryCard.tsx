import { durationLabel, historyDetailLabel } from "../domain/historyLabels";
import { recordDateLabel } from "../domain/recordDateLabel";
import { formatKg } from "../domain/volumeCaption";
import type { HistoryItem } from "../domain/workoutHistory";

type Props = {
	item: HistoryItem;
};

export function HistoryCard({ item }: Props) {
	const summary = `${durationLabel(item.durationMs)} · ${formatKg(item.volumeKg)} kg`;
	const detail = historyDetailLabel(item.setCount, item.exerciseCount);

	return (
		<li className="rounded-[18px] border border-borda bg-surface px-4 py-3.5">
			<div className="flex items-baseline justify-between gap-3">
				<h2 className="truncate text-base font-semibold text-texto">
					{item.title}
				</h2>
				<time
					className="shrink-0 text-sm text-claro"
					dateTime={new Date(item.startedAt).toISOString()}
				>
					{recordDateLabel(item.startedAt)}
				</time>
			</div>
			<p className="mt-1 text-sm text-claro">{summary}</p>
			<p className="mt-0.5 text-sm text-claro/70">{detail}</p>
		</li>
	);
}
