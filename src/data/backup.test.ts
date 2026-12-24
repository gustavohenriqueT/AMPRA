import { describe, expect, it } from "vitest";
import {
	BACKUP_VERSION,
	type BackupTables,
	backupFileName,
	backupSummary,
	createBackup,
	parseBackup,
} from "./backup";

const NOW = 1700000000000;

function emptyTables(): BackupTables {
	return {
		workouts: [],
		exercises: [],
		sets: [],
		records: [],
		unlocked: [],
		goals: [],
		routineDays: [],
	};
}

function textWith(changes: Record<string, unknown>): string {
	return JSON.stringify({ ...createBackup(emptyTables(), NOW), ...changes });
}

describe("createBackup", () => {
	it("junta o formato, a versão, a data e as tabelas", () => {
		const backup = createBackup(emptyTables(), NOW);

		expect(backup).toEqual({
			format: "ampra-backup",
			version: BACKUP_VERSION,
			exportedAt: NOW,
			tables: emptyTables(),
		});
	});
});

describe("parseBackup", () => {
	it("lê de volta o que foi exportado", () => {
		const tables = {
			...emptyTables(),
			workouts: [
				{
					id: "w1",
					title: "Costas",
					startedAt: 1000,
					endedAt: 2000,
					updatedAt: 2000,
				},
			],
		};
		const backup = createBackup(tables, NOW);

		expect(parseBackup(JSON.stringify(backup))).toEqual({
			ok: true,
			backup,
		});
	});

	it("recusa um texto que não é JSON", () => {
		expect(parseBackup("{não é json")).toEqual({
			ok: false,
			reason: "O arquivo não é um JSON válido.",
		});
	});

	it("recusa um JSON que não é backup do AMPRA", () => {
		const result = parseBackup(textWith({ format: "outro-app" }));

		expect(result).toEqual({
			ok: false,
			reason: "Este arquivo não é um backup do AMPRA.",
		});
	});

	it("recusa um JSON que é uma lista", () => {
		expect(parseBackup("[]").ok).toBe(false);
	});

	it("recusa um backup de versão mais nova", () => {
		const result = parseBackup(textWith({ version: BACKUP_VERSION + 1 }));

		expect(result).toEqual({
			ok: false,
			reason: expect.stringContaining("mais nova"),
		});
	});

	it("recusa um backup sem uma das tabelas", () => {
		const tables = { ...emptyTables(), sets: undefined };
		const result = parseBackup(textWith({ tables }));

		expect(result).toEqual({
			ok: false,
			reason: expect.stringContaining("sets"),
		});
	});

	it("recusa uma linha sem chave", () => {
		const tables = { ...emptyTables(), workouts: [{ title: "Sem id" }] };
		const result = parseBackup(textWith({ tables }));

		expect(result).toEqual({
			ok: false,
			reason: expect.stringContaining("workouts"),
		});
	});
});

describe("backupFileName", () => {
	it("usa a data local com mês e dia de dois dígitos", () => {
		const timestamp = new Date(2026, 0, 5, 23, 59).getTime();

		expect(backupFileName(timestamp)).toBe("ampra-backup-2026-01-05.json");
	});

	it("não troca o dia logo depois da meia-noite", () => {
		const timestamp = new Date(2026, 11, 24, 0, 5).getTime();

		expect(backupFileName(timestamp)).toBe("ampra-backup-2026-12-24.json");
	});
});

describe("backupSummary", () => {
	it("mostra a data local e conta só os treinos terminados", () => {
		const exportedAt = new Date(2026, 11, 24, 8, 30).getTime();
		const backup = createBackup(
			{
				...emptyTables(),
				workouts: [
					{ id: "w1", title: "A", startedAt: 1, endedAt: 2, updatedAt: 2 },
					{ id: "w2", title: "B", startedAt: 3, updatedAt: 3 },
				],
			},
			exportedAt,
		);

		expect(backupSummary(backup)).toEqual({
			dateLabel: "24/12/2026",
			workoutCount: 1,
		});
	});

	it("conta zero treinos num backup vazio", () => {
		const exportedAt = new Date(2026, 0, 5).getTime();
		const backup = createBackup(emptyTables(), exportedAt);

		expect(backupSummary(backup)).toEqual({
			dateLabel: "05/01/2026",
			workoutCount: 0,
		});
	});
});
