export function cleanName(name: string): string {
	return name.replace(/\s+/g, " ").trim();
}

export function normalizeName(name: string): string {
	return cleanName(name)
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.toLowerCase();
}
