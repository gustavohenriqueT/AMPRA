import { describe, expect, it } from "vitest";
import { percentChange, volumeChangeLabel } from "./volumeChange";

describe("percentChange", () => {
	it("calcula o aumento em porcentagem", () => {
		expect(percentChange(112, 100)).toBe(12);
	});

	it("calcula a queda como número negativo", () => {
		expect(percentChange(80, 100)).toBe(-20);
	});

	it("devolve zero quando o volume é igual", () => {
		expect(percentChange(100, 100)).toBe(0);
	});

	it("não calcula sem treino na semana passada", () => {
		expect(percentChange(100, 0)).toBeUndefined();
	});

	it("arredonda para número inteiro", () => {
		expect(percentChange(1234, 1000)).toBe(23);
	});
});

describe("volumeChangeLabel", () => {
	it("mostra seta para cima no aumento", () => {
		expect(volumeChangeLabel(12)).toBe("↑ 12% vs semana passada");
	});

	it("mostra seta para baixo na queda, sem sinal de menos", () => {
		expect(volumeChangeLabel(-20)).toBe("↓ 20% vs semana passada");
	});

	it("avisa quando ficou igual", () => {
		expect(volumeChangeLabel(0)).toBe("Igual à semana passada");
	});

	it("não mostra nada sem base de comparação", () => {
		expect(volumeChangeLabel(undefined)).toBeUndefined();
	});
});
