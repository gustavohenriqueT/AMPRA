type Props = {
	value: number;
	label: string;
};

export function StatTile({ value, label }: Props) {
	return (
		<div className="flex-1 rounded-2xl border border-borda bg-surface px-2 py-3 text-center">
			<p className="font-display text-[32px] font-extrabold leading-none text-texto">
				{value}
			</p>
			<p className="mt-1 text-xs text-claro">{label}</p>
		</div>
	);
}
