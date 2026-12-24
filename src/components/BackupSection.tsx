import { type ChangeEvent, useRef, useState } from "react";
import { type Backup, backupSummary } from "../data/backup";
import { historyCountLabel } from "../domain/historyLabels";
import {
	applyBackup,
	exportBackupFile,
	readBackupFile,
} from "../share/backupFile";
import { Button } from "./Button";
import { SettingsRow } from "./SettingsRow";

type Notice = { kind: "success" | "error"; text: string };

export function BackupSection() {
	const inputRef = useRef<HTMLInputElement>(null);
	const [pending, setPending] = useState<Backup | null>(null);
	const [busy, setBusy] = useState(false);
	const [notice, setNotice] = useState<Notice | null>(null);

	async function exportData() {
		if (busy) {
			return;
		}

		setBusy(true);
		setNotice(null);

		try {
			const result = await exportBackupFile(Date.now());

			if (result === "shared") {
				setNotice({
					kind: "success",
					text: "Backup pronto. Guarde o arquivo em um lugar seguro.",
				});
			}

			if (result === "downloaded") {
				setNotice({
					kind: "success",
					text: "Backup baixado. Guarde o arquivo em um lugar seguro.",
				});
			}
		} catch {
			setNotice({ kind: "error", text: "Não foi possível criar o backup." });
		} finally {
			setBusy(false);
		}
	}

	async function pickFile(event: ChangeEvent<HTMLInputElement>) {
		const file = event.target.files?.[0];

		event.target.value = "";

		if (!file) {
			return;
		}

		setNotice(null);

		const result = await readBackupFile(file);

		if (!result.ok) {
			setNotice({ kind: "error", text: result.reason });
			return;
		}

		setPending(result.backup);
	}

	async function confirmRestore() {
		if (!pending) {
			return;
		}

		setBusy(true);

		try {
			await applyBackup(pending);
		} catch {
			setPending(null);
			setBusy(false);
			setNotice({
				kind: "error",
				text: "Não foi possível restaurar o backup. Seus dados atuais foram mantidos.",
			});
		}
	}

	if (pending) {
		const { dateLabel, workoutCount } = backupSummary(pending);

		return (
			<div className="rounded-2xl border border-borda bg-surface p-4">
				<p className="text-[15px] font-semibold text-texto">
					Substituir seus dados?
				</p>
				<p className="mt-1 text-sm text-claro">
					{`Backup de ${dateLabel} · ${historyCountLabel(workoutCount)}`}
				</p>
				<p className="mt-2 text-sm text-claro">
					Tudo o que está neste aparelho agora será trocado pelo conteúdo do
					backup. Isso não pode ser desfeito.
				</p>
				<div className="mt-3.5 grid grid-cols-2 gap-2.5">
					<Button
						variant="secondary"
						size="sm"
						disabled={busy}
						onClick={() => setPending(null)}
					>
						Cancelar
					</Button>
					<Button size="sm" disabled={busy} onClick={confirmRestore}>
						Substituir
					</Button>
				</div>
			</div>
		);
	}

	return (
		<>
			<div className="divide-y divide-borda rounded-2xl border border-borda bg-surface px-4">
				<SettingsRow label="Exportar meus dados" onClick={exportData} />
				<SettingsRow
					label="Importar dados"
					onClick={() => inputRef.current?.click()}
				/>
			</div>

			<input
				ref={inputRef}
				type="file"
				accept="application/json,.json"
				aria-label="Escolher arquivo de backup"
				tabIndex={-1}
				className="sr-only"
				onChange={pickFile}
			/>

			{notice ? (
				<p
					role={notice.kind === "error" ? "alert" : "status"}
					className="rounded-xl border border-claro/40 bg-claro/10 px-3 py-2.5 text-sm text-texto"
				>
					{notice.text}
				</p>
			) : null}
		</>
	);
}
