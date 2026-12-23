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

export function recordDateLabel(timestamp: number): string {
	const date = new Date(timestamp);

	return `${date.getDate()} ${MONTHS[date.getMonth()]}`;
}
