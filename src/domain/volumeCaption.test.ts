import { describe, expect, it } from "vitest";
import { formatKg, volumeCaption } from "./volumeCaption";
import type { WeekComparison } from "./weeklyVolume";

function comparison(currentKg: number, previousKg: number): WeekComparison {
	return {
		currentKg,
		previousKg,
		remainingKg: Math.max(previousKg - currentKg, 0),
		progress: previousKg > 0 ? currentKg / previousKg : undefined,
	};
}

describe("formatKg", () => {
	it("uses a dot for thousands", () => {
		expect(formatKg(12400)).toBe("12.400");
	});

	it("rounds to whole kilos", () => {
		expect(formatKg(187.4)).toBe("187");
	});
});

describe("volumeCaption", () => {
	it("says there is nothing to compare without last week", () => {
		expect(volumeCaption(comparison(800, 0))).toBe(
			"Sem treinos na semana passada para comparar",
		);
	});

	it("says how much is missing to beat last week", () => {
		expect(volumeCaption(comparison(8140, 12400))).toBe(
			"Faltam 4.260 kg para superar a semana passada",
		);
	});

	it("rounds what is missing up so it never shows zero", () => {
		expect(volumeCaption(comparison(999.6, 1000))).toBe(
			"Faltam 1 kg para superar a semana passada",
		);
	});

	it("says by how much last week was beaten", () => {
		expect(volumeCaption(comparison(13000, 12400))).toBe(
			"Você superou a semana passada em 600 kg",
		);
	});

	it("says it matched last week on a tie", () => {
		expect(volumeCaption(comparison(12400, 12400))).toBe(
			"Você igualou a semana passada",
		);
	});
});
