import { describe, expect, it } from "vitest";
import { barHeights } from "./barHeights";

describe("barHeights", () => {
	it("escala as barras pela semana mais forte", () => {
		expect(barHeights([50, 100, 25])).toEqual([50, 100, 25]);
	});

	it("mantém uma altura mínima para semanas sem treino", () => {
		expect(barHeights([0, 100])).toEqual([4, 100]);
	});

	it("usa a altura mínima em todas quando não há treino algum", () => {
		expect(barHeights([0, 0, 0])).toEqual([4, 4, 4]);
	});

	it("devolve lista vazia para lista vazia", () => {
		expect(barHeights([])).toEqual([]);
	});
});
