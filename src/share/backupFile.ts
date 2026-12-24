import type { Backup } from "../data/backup";
import { type BackupResult, backupFileName, parseBackup } from "../data/backup";
import { exportBackup, restoreBackup } from "../data/repo/backupRepo";
import { type ShareResult, shareFile } from "./shareFile";

export async function exportBackupFile(now: number): Promise<ShareResult> {
	const backup = await exportBackup(now);
	const blob = new Blob([JSON.stringify(backup)], {
		type: "application/json",
	});

	return shareFile(blob, backupFileName(now));
}

export async function readBackupFile(file: File): Promise<BackupResult> {
	return parseBackup(await file.text());
}

export async function applyBackup(backup: Backup): Promise<void> {
	await restoreBackup(backup);
	window.location.reload();
}
