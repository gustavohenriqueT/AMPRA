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

export function workoutDateLabel(now: number): string {
	const date = new Date(now);
	const weekday = WEEKDAYS[date.getDay()] ?? "";
	const month = MONTHS[date.getMonth()] ?? "";

	return `${weekday.charAt(0)}${weekday.slice(1).toLowerCase()}, ${date.getDate()} ${month.toLowerCase()}`;
}
