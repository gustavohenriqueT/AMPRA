type Props = {
	label: string;
	value?: string;
	onClick: () => void;
};

export function SettingsRow({ label, value, onClick }: Props) {
	return (
		<button
			type="button"
			onClick={onClick}
			className="flex w-full items-center justify-between py-3.5 text-left text-[15px] text-texto"
		>
			<span>{label}</span>
			<span className="flex items-center gap-2 text-claro">
				{value}
				<svg
					viewBox="0 0 24 24"
					width="18"
					height="18"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M9 6l6 6-6 6" />
				</svg>
			</span>
		</button>
	);
}
