export function Logo() {
	return (
		<svg
			width="30"
			height="25"
			viewBox="24 90 464 360"
			role="img"
			aria-label="AMPRA"
		>
			<defs>
				<mask
					id="ampra-logo-mask"
					maskUnits="userSpaceOnUse"
					x="0"
					y="0"
					width="512"
					height="512"
				>
					<rect width="512" height="512" fill="#fff" />
					<path
						d="M118 404 L256 126 L394 404"
						fill="none"
						stroke="#000"
						strokeWidth="92"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</mask>
			</defs>
			<g mask="url(#ampra-logo-mask)">
				<path
					d="M40 258 H420"
					stroke="#F2D155"
					strokeWidth="30"
					strokeLinecap="round"
					fill="none"
				/>
				<path
					d="M96 322 H472"
					stroke="#F2D155"
					strokeWidth="30"
					strokeLinecap="round"
					fill="none"
				/>
				<path
					d="M40 386 H330"
					stroke="#F2D155"
					strokeWidth="30"
					strokeLinecap="round"
					fill="none"
				/>
			</g>
			<path
				d="M118 404 L256 126 L394 404"
				fill="none"
				stroke="#E6F4F5"
				strokeWidth="60"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}
