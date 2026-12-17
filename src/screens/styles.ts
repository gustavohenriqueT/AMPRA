export const mutedStyle = { color: "var(--color-claro)", margin: 0 } as const;

export const cardStyle = {
	background: "var(--color-surface, #1B393C)",
	border: "1px solid var(--color-border, #2A4F53)",
	borderRadius: 16,
	padding: 20,
} as const;

export const titleStyle = {
	fontFamily: "var(--font-display)",
	fontSize: 32,
	margin: 0,
} as const;

export function chipStyle(selected: boolean, done: boolean) {
	return {
		font: "inherit",
		padding: "8px 14px",
		borderRadius: 999,
		cursor: "pointer",
		color: "var(--color-text, #E6F4F5)",
		background: selected ? "var(--color-principal, #2D7980)" : "transparent",
		border: `1px solid ${
			selected
				? "var(--color-principal, #2D7980)"
				: "var(--color-border, #2A4F53)"
		}`,
		opacity: done && !selected ? 0.6 : 1,
	} as const;
}
