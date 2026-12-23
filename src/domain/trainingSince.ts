const MONTHS = [
	"jan",
	"fev",
	"mar",
	"abr",
	"mai",
	"jun",
	"jul",
	"ago",
	"set",
	"out",
	"nov",
	"dez",
];

export function trainingSinceLabel(startedAts: number[]): string | undefined {
	if (startedAts.length === 0) {
		return undefined;
	}

	const first = new Date(Math.min(...startedAts));

	return `${MONTHS[first.getMonth()]} ${first.getFullYear()}`;
}
