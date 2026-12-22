export function barHeights(values: number[], minPercent = 4): number[] {
	const max = Math.max(0, ...values);

	return values.map((value) => {
		if (max === 0) {
			return minPercent;
		}

		return Math.max((value / max) * 100, minPercent);
	});
}
