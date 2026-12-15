import { describe, expect, it } from "vitest";
import type { SetKind } from "./types";
import { workingSets } from "./workingSets";

const set = (id: string, kind: SetKind) => ({ id, kind });

describe("workingSets", () => {
	it("drops warm-up sets and keeps the order of the rest", () => {
		const sets = [set("a", "warmup"), set("b", "work"), set("c", "work")];

		expect(workingSets(sets).map((item) => item.id)).toEqual(["b", "c"]);
	});

	it("returns an empty list when every set is a warm-up", () => {
		expect(workingSets([set("a", "warmup")])).toEqual([]);
	});
});
