import type {
	Exercise,
	Goal,
	PersonalRecord,
	RoutineDay,
	Unlocked,
	Workout,
	WorkoutSet,
} from "./types";

export const BACKUP_FORMAT = "ampra-backup";
export const BACKUP_VERSION = 1;

export type BackupTables = {
	workouts: Workout[];
	exercises: Exercise[];
	sets: WorkoutSet[];
	records: PersonalRecord[];
	unlocked: Unlocked[];
	goals: Goal[];
	routineDays: RoutineDay[];
};

export type Backup = {
	format: typeof BACKUP_FORMAT;
	version: number;
	exportedAt: number;
	tables: BackupTables;
};

export type BackupResult =
	{ ok: true; backup: Backup } | { ok: false; reason: string };

const KEY_FIELD: Record<keyof BackupTables, string> = {
	workouts: "id",
	exercises: "id",
	sets: "id",
	records: "id",
	unlocked: "key",
	goals: "id",
	routineDays: "id",
};

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function fail(reason: string): BackupResult {
	return { ok: false, reason };
}

export function createBackup(tables: BackupTables, now: number): Backup {
	return {
		format: BACKUP_FORMAT,
		version: BACKUP_VERSION,
		exportedAt: now,
		tables,
	};
}

export function parseBackup(text: string): BackupResult {
	let raw: unknown;

	try {
		raw = JSON.parse(text);
	} catch {
		return fail("O arquivo não é um JSON válido.");
	}

	if (!isRecord(raw) || raw.format !== BACKUP_FORMAT) {
		return fail("Este arquivo não é um backup do AMPRA.");
	}

	if (typeof raw.version !== "number" || raw.version > BACKUP_VERSION) {
		return fail(
			"Este backup vem de uma versão mais nova do AMPRA. Atualize o app e tente de novo.",
		);
	}

	const tables = raw.tables;

	if (typeof raw.exportedAt !== "number" || !isRecord(tables)) {
		return fail("O backup está incompleto.");
	}

	for (const [name, keyField] of Object.entries(KEY_FIELD)) {
		const rows = tables[name];

		if (!Array.isArray(rows)) {
			return fail(`O backup está incompleto: faltam os dados de ${name}.`);
		}

		const valid = rows.every(
			(row) => isRecord(row) && typeof row[keyField] === "string",
		);

		if (!valid) {
			return fail(`O backup está corrompido na tabela ${name}.`);
		}
	}

	return { ok: true, backup: raw as Backup };
}

function twoDigits(value: number): string {
	return String(value).padStart(2, "0");
}

export function backupFileName(timestamp: number): string {
	const date = new Date(timestamp);
	const year = date.getFullYear();
	const month = twoDigits(date.getMonth() + 1);
	const day = twoDigits(date.getDate());

	return `ampra-backup-${year}-${month}-${day}.json`;
}

export function backupSummary(backup: Backup): {
	dateLabel: string;
	workoutCount: number;
} {
	const date = new Date(backup.exportedAt);
	const day = twoDigits(date.getDate());
	const month = twoDigits(date.getMonth() + 1);
	const workoutCount = backup.tables.workouts.filter(
		(workout) => workout.endedAt !== undefined,
	).length;

	return { dateLabel: `${day}/${month}/${date.getFullYear()}`, workoutCount };
}
