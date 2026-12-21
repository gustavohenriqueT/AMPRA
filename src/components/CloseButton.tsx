type Props = {
	onClick: () => void;
};

export function CloseButton({ onClick }: Props) {
	return (
		<button
			type="button"
			onClick={onClick}
			aria-label="Fechar"
			className="-mr-2 p-2 text-claro"
		>
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				width="24"
				height="24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
			>
				<path d="M5 5l14 14M19 5L5 19" />
			</svg>
		</button>
	);
}
