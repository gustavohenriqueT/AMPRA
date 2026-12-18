import type { WeekComparison } from "./weeklyVolume";

const numberFormat = new Intl.NumberFormat("pt-BR");

export function formatKg(kg: number): string {
	return numberFormat.format(Math.round(kg));
}

export function volumeCaption(comparison: WeekComparison): string {
	const { currentKg, previousKg, remainingKg } = comparison;

	if (previousKg === 0) {
		return "Sem treinos na semana passada para comparar";
	}

	if (remainingKg > 0) {
		return `Faltam ${formatKg(Math.ceil(remainingKg))} kg para superar a semana passada`;
	}

	if (currentKg > previousKg) {
		return `Você superou a semana passada em ${formatKg(Math.ceil(currentKg - previousKg))} kg`;
	}

	return "Você igualou a semana passada";
}
