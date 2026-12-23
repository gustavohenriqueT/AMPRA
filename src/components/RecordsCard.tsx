import type { NamedRecord } from "../data/repo/progressRepo";
import { recordDateLabel } from "../domain/recordDateLabel";

const numberFormat = new Intl.NumberFormat("pt-BR");

type Props = {
	records: NamedRecord[];
	total: number;
};

export function RecordsCard({ records, total }: Props) {
	return (
		<section className="rounded-2xl border border-borda bg-surface px-4 pb-1 pt-4">
			<div className="flex items-baseline justify-between pb-2.5 text-[13px] text-claro">
				<h2>Recordes recentes</h2>
				<p>{total} no total</p>
			</div>

			{records.length === 0 ? (
				<p className="border-t border-borda py-4 text-sm text-claro">
					Seus recordes aparecem aqui quando você superar uma marca.
				</p>
			) : null}

			{records.map((record) => (
				<div
					key={`${record.exerciseId}-${record.doneAt}`}
					className="flex items-center justify-between border-t border-borda py-3"
				>
					<div>
						<p className="text-[15px] font-medium">{record.exerciseName}</p>
						<p className="mt-0.5 text-xs text-claro">
							{recordDateLabel(record.doneAt)}
						</p>
					</div>
					<div className="flex items-center gap-2.5">
						<span className="font-display text-[26px] font-bold">
							{`${numberFormat.format(record.weightKg)} kg × ${record.reps}`}
						</span>
						<span className="rounded-full bg-destaque px-2.5 py-0.5 text-xs font-bold text-escuro">
							PR
						</span>
					</div>
				</div>
			))}
		</section>
	);
}
