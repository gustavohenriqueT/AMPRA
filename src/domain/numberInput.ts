export function parseNumber(text: string): number {
	return Number(text.trim().replace(",", "."));
}

export function formatInput(value: number): string {
	return String(value).replace(".", ",");
}
