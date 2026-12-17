import { describe, expect, it } from "vitest";
import { namesForIds, parseExerciseLines } from "./exerciseLines";

describe("parseExerciseLines", () => {
	it("returns one name per line", () => {
		expect(parseExerciseLines("Supino reto\nCrucifixo")).toEqual([
			"Supino reto",
			"Crucifixo",
		]);
	});

	it("cleans spaces and drops empty lines", () => {
		expect(parseExerciseLines("  Supino   reto \n\n   \nRemada")).toEqual([
			"Supino reto",
			"Remada",
		]);
	});

	it("returns an empty list for empty text", () => {
		expect(parseExerciseLines("")).toEqual([]);
	});
});

describe("namesForIds", () => {
	const exercises = [
		{ id: "a", name: "Supino reto" },
		{ id: "b", name: "Crucifixo" },
	];

	it("keeps the order of the ids", () => {
		expect(namesForIds(["b", "a"], exercises)).toEqual([
			"Crucifixo",
			"Supino reto",
		]);
	});

	it("skips ids that no longer exist", () => {
		expect(namesForIds(["a", "gone"], exercises)).toEqual(["Supino reto"]);
	});
});
