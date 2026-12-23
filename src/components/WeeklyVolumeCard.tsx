import { barHeights } from "../domain/barHeights";
import { formatKg } from "../domain/volumeCaption";
import type { WeekVolume } from "../domain/weeklyVolume";

type Props = {
	weeks: WeekVolume[];
	changeLabel?: string;
};

export function WeeklyVolumeCard({ weeks, changeLabel }: Props) {
	const heights = barHeights(weeks.map((week) => week.volumeKg));
	const current = weeks.at(-1)?.volumeKg ?? 0;
	const lastIndex = weeks.length - 1;
	const caption = weeks
		.map((week, index) => `S${index + 1} ${formatKg(week.volumeKg)} kg`)
		.join(", ");

	return (
		<section className="rounded-2xl border border-borda bg-surface p-4">
			<div className="flex items-baseline justify-between text-[13px] text-claro">
				<h2>Volume semanal</h2>
				<p>últimas {weeks.length} semanas</p>
			</div>

			<p className="mt-1 flex flex-wrap items-baseline gap-x-2.5">
				<span className="font-display text-5xl font-bold leading-none">
					{formatKg(current)}
				</span>
				<span className="-ml-1 text-sm font-medium text-claro">kg</span>
				{changeLabel ? (
					<span className="text-[13px] text-claro">{changeLabel}</span>
				) : null}
			</p>

			<figure className="mt-3 flex gap-2">
				<figcaption className="sr-only">
					Volume por semana: {caption}
				</figcaption>
				{weeks.map((week, index) => (
					<div
						key={week.weekStart}
						className="flex flex-1 flex-col items-center gap-1.5"
					>
						<div className="flex h-[110px] w-full items-end">
							<div
								className={`w-full rounded-md ${
									index === lastIndex ? "bg-claro" : "bg-claro/35"
								}`}
								style={{ height: `${heights[index]}%` }}
							/>
						</div>
						<span className="text-xs text-claro">{`S${index + 1}`}</span>
					</div>
				))}
			</figure>
		</section>
	);
}
