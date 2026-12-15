const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 3600;

export function elapsedMs(startedAt: number, now: number): number {
	return Math.max(0, now - startedAt);
}

export function formatDuration(ms: number): string {
	const totalSeconds = Math.floor(ms / MS_PER_SECOND);
	const hours = Math.floor(totalSeconds / SECONDS_PER_HOUR);
	const minutes = Math.floor(
		(totalSeconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE,
	);
	const seconds = totalSeconds % SECONDS_PER_MINUTE;

	const mm = String(minutes).padStart(2, "0");
	const ss = String(seconds).padStart(2, "0");

	if (hours > 0) {
		return `${hours}:${mm}:${ss}`;
	}

	return `${mm}:${ss}`;
}
