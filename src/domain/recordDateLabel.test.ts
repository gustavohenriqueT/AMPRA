import { describe, expect, it } from "vitest";
import { recordDateLabel } from "./recordDateLabel";

describe("recordDateLabel", () => {
	it("mostra dia e mês abreviado em minúsculas", () => {
		expect(recordDateLabel(new Date(2026, 11, 12).getTime())).toBe("12 dez");
	});

	it("não coloca zero à esquerda no dia", () => {
		expect(recordDateLabel(new Date(2027, 0, 1).getTime())).toBe("1 jan");
	});

	it("mantém o dia mesmo no fim da noite", () => {
		const lateNight = new Date(2026, 5, 30, 23, 59).getTime();

		expect(recordDateLabel(lateNight)).toBe("30 jun");
	});
});
