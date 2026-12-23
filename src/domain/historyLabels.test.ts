import { describe, expect, it } from "vitest";
import {
	durationLabel,
	historyCountLabel,
	historyDetailLabel,
} from "./historyLabels";

const MIN = 60000;

describe("durationLabel", () => {
	it("mostra zero minutos", () => {
		expect(durationLabel(0)).toBe("0 min");
	});

	it("mostra só minutos abaixo de uma hora", () => {
		expect(durationLabel(52 * MIN)).toBe("52 min");
	});

	it("mostra só a hora quando não sobram minutos", () => {
		expect(durationLabel(60 * MIN)).toBe("1h");
	});

	it("completa os minutos com zero à esquerda", () => {
		expect(durationLabel(65 * MIN)).toBe("1h 05");
	});

	it("mostra horas e minutos", () => {
		expect(durationLabel(90 * MIN)).toBe("1h 30");
	});

	it("arredonda antes de separar em horas", () => {
		expect(durationLabel(59.6 * MIN)).toBe("1h");
	});
});

describe("historyDetailLabel", () => {
	it("usa o plural", () => {
		expect(historyDetailLabel(12, 4)).toBe("12 séries · 4 exercícios");
	});

	it("usa o singular com um de cada", () => {
		expect(historyDetailLabel(1, 1)).toBe("1 série · 1 exercício");
	});

	it("trata zero como plural", () => {
		expect(historyDetailLabel(0, 0)).toBe("0 séries · 0 exercícios");
	});
});

describe("historyCountLabel", () => {
	it("avisa quando não há treinos", () => {
		expect(historyCountLabel(0)).toBe("Nenhum treino registrado");
	});

	it("usa o singular com um treino", () => {
		expect(historyCountLabel(1)).toBe("1 treino registrado");
	});

	it("usa o plural com vários treinos", () => {
		expect(historyCountLabel(12)).toBe("12 treinos registrados");
	});
});
