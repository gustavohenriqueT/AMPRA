const WEEKDAYS = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
const MONTHS = [
	"JAN",
	"FEV",
	"MAR",
	"ABR",
	"MAI",
	"JUN",
	"JUL",
	"AGO",
	"SET",
	"OUT",
	"NOV",
	"DEZ",
];

export function shortDateLabel(now: number): string {
	const date = new Date(now);

	return `${WEEKDAYS[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]}`;
}
