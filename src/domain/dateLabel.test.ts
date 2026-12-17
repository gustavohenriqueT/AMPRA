import { describe, expect, it } from "vitest";
import { shortDateLabel } from "./dateLabel";

describe("shortDateLabel", () => {
	it("shows weekday, day and month in capitals", () => {
		const sunday = new Date(2026, 11, 13, 10).getTime();

		expect(shortDateLabel(sunday)).toBe("DOM, 13 DEZ");
	});

	it("does not pad the day and handles the new year", () => {
		const friday = new Date(2027, 0, 1, 9).getTime();

		expect(shortDateLabel(friday)).toBe("SEX, 1 JAN");
	});

	it("keeps the accent on saturday", () => {
		const saturday = new Date(2026, 11, 19, 23).getTime();

		expect(shortDateLabel(saturday)).toBe("SÁB, 19 DEZ");
	});
});
