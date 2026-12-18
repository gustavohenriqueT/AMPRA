import { describe, expect, it } from "vitest";
import { weekGoalLabel } from "./weekGoalLabel";

describe("weekGoalLabel", () => {
	it("says the goal was reached, also when it was exceeded", () => {
		expect(weekGoalLabel(4, 4)).toBe("Meta de 4 treinos na semana batida");
		expect(weekGoalLabel(5, 4)).toBe("Meta de 4 treinos na semana batida");
	});

	it("says how many workouts are missing", () => {
		expect(weekGoalLabel(1, 3)).toBe(
			"1 de 3 treinos esta semana · falta 2 para bater a meta",
		);
	});

	it("uses the singular for a goal of one", () => {
		expect(weekGoalLabel(0, 1)).toBe(
			"0 de 1 treino esta semana · falta 1 para bater a meta",
		);
		expect(weekGoalLabel(1, 1)).toBe("Meta de 1 treino na semana batida");
	});
});
