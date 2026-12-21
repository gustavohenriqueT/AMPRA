import { describe, expect, it } from "vitest";
import { coverCrop } from "./coverCrop";

const story = { width: 1080, height: 1920 };

describe("coverCrop", () => {
	it("usa a foto inteira quando ela já tem a proporção do cartão", () => {
		const crop = coverCrop({ width: 1080, height: 1920 }, story);

		expect(crop).toEqual({ x: 0, y: 0, width: 1080, height: 1920 });
	});

	it("corta as laterais de uma foto deitada", () => {
		const crop = coverCrop({ width: 4000, height: 3000 }, story);

		expect(crop.y).toBe(0);
		expect(crop.height).toBeCloseTo(3000);
		expect(crop.width).toBeCloseTo(1687.5);
		expect(crop.x).toBeCloseTo(1156.25);
	});

	it("corta em cima e embaixo de uma foto muito alta", () => {
		const crop = coverCrop({ width: 1000, height: 4000 }, story);

		expect(crop.x).toBeCloseTo(0);
		expect(crop.width).toBeCloseTo(1000);
		expect(crop.height).toBeCloseTo(1777.78, 1);
		expect(crop.y).toBeCloseTo(1111.11, 1);
	});
});
