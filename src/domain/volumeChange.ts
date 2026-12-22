export function percentChange(
	current: number,
	previous: number,
): number | undefined {
	if (previous <= 0) {
		return undefined;
	}

	return Math.round(((current - previous) / previous) * 100);
}

export function volumeChangeLabel(
	change: number | undefined,
): string | undefined {
	if (change === undefined) {
		return undefined;
	}

	if (change > 0) {
		return `↑ ${change}% vs semana passada`;
	}

	if (change < 0) {
		return `↓ ${Math.abs(change)}% vs semana passada`;
	}

	return "Igual à semana passada";
}
