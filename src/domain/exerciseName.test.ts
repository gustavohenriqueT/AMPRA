import { describe, expect, it } from "vitest";
import { cleanName, normalizeName } from "./exerciseName";

describe("cleanName", () => {
	it("trims and collapses spaces but keeps the case", () => {
		expect(cleanName("  Supino   Reto (Halteres) ")).toBe(
			"Supino Reto (Halteres)",
		);
	});
});

describe("normalizeName", () => {
	it("ignores case and surrounding spaces", () => {
		expect(normalizeName("  Supino Reto ")).toBe("supino reto");
	});

	it("ignores accents", () => {
		expect(normalizeName("Tríceps Testa")).toBe("triceps testa");
	});

	it("collapses repeated spaces", () => {
		expect(normalizeName("Supino   Reto")).toBe("supino reto");
	});
});
