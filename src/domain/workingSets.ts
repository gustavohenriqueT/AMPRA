import type { SetKind } from "./types";

export function workingSets<T extends { kind: SetKind }>(sets: T[]): T[] {
	return sets.filter((set) => set.kind === "work");
}
