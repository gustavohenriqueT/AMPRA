import { describe, expect, it } from "vitest";
import { trainingSinceLabel } from "./trainingSince";

function at(year: number, month: number, day: number): number {
	return new Date(year, month - 1, day).getTime();
}

describe("trainingSinceLabel", () => {
	it("não devolve nada sem treinos", () => {
		expect(trainingSinceLabel([])).toBeUndefined();
	});

	it("mostra mês e ano do treino", () => {
		expect(trainingSinceLabel([at(2026, 12, 22)])).toBe("dez 2026");
	});

	it("usa o treino mais antigo, em qualquer ordem", () => {
		const dates = [at(2026, 12, 22), at(2026, 10, 5), at(2026, 11, 1)];

		expect(trainingSinceLabel(dates)).toBe("out 2026");
	});

	it("respeita a virada de ano", () => {
		expect(trainingSinceLabel([at(2025, 1, 1), at(2026, 3, 9)])).toBe(
			"jan 2025",
		);
	});
});
