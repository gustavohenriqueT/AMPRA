import { describe, expect, it } from "vitest";
import { previousWeek, startOfWeek } from "./weeks";

const at = (year: number, month: number, day: number, hour = 12) =>
	new Date(year, month - 1, day, hour).getTime();

describe("startOfWeek", () => {
	it("devolve a própria segunda 00:00 quando já é segunda", () => {
		expect(startOfWeek(at(2026, 12, 14, 10))).toBe(at(2026, 12, 14, 0));
	});

	it("volta até a segunda a partir de uma quarta", () => {
		expect(startOfWeek(at(2026, 12, 16))).toBe(at(2026, 12, 14, 0));
	});

	it("trata o domingo como último dia da semana", () => {
		expect(startOfWeek(at(2026, 12, 13, 23))).toBe(at(2026, 12, 7, 0));
	});

	it("atravessa a virada de mês", () => {
		expect(startOfWeek(at(2026, 12, 2))).toBe(at(2026, 11, 30, 0));
	});
});

describe("previousWeek", () => {
	it("volta 7 dias", () => {
		expect(previousWeek(at(2026, 12, 14, 0))).toBe(at(2026, 12, 7, 0));
	});

	it("atravessa a virada de ano", () => {
		expect(previousWeek(at(2027, 1, 4, 0))).toBe(at(2026, 12, 28, 0));
	});
});
