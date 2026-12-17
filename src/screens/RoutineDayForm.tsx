import { type FormEvent, useState } from "react";
import { parseExerciseLines } from "../domain/exerciseLines";
import { cleanName } from "../domain/exerciseName";
import { mutedStyle, titleStyle } from "./styles";

const fieldStyle = {
	width: "100%",
	boxSizing: "border-box",
	font: "inherit",
	padding: 12,
} as const;

type Props = {
	initialName: string;
	initialExercises: string;
	onSave: (name: string, exerciseNames: string[]) => Promise<void>;
	onCancel: () => void;
};

export function RoutineDayForm({
	initialName,
	initialExercises,
	onSave,
	onCancel,
}: Props) {
	const [name, setName] = useState(initialName);
	const [exercises, setExercises] = useState(initialExercises);
	const [error, setError] = useState("");

	async function handleSubmit(event: FormEvent) {
		event.preventDefault();

		const cleanedName = cleanName(name);
		const exerciseNames = parseExerciseLines(exercises);

		if (cleanedName === "") {
			setError("Dê um nome ao dia.");
			return;
		}

		if (exerciseNames.length === 0) {
			setError("Adicione pelo menos um exercício.");
			return;
		}

		try {
			await onSave(cleanedName, exerciseNames);
		} catch {
			setError("Não foi possível salvar. Tente de novo.");
		}
	}

	return (
		<form
			onSubmit={handleSubmit}
			style={{ padding: 24, display: "grid", gap: 16 }}
		>
			<h1 style={titleStyle}>Dia da ficha</h1>

			<label style={{ display: "grid", gap: 6 }}>
				Nome do dia
				<input
					style={fieldStyle}
					value={name}
					placeholder="Ex.: Costas e bíceps"
					onChange={(event) => setName(event.target.value)}
				/>
			</label>

			<label style={{ display: "grid", gap: 6 }}>
				Exercícios (um por linha)
				<textarea
					style={{ ...fieldStyle, minHeight: 160 }}
					value={exercises}
					onChange={(event) => setExercises(event.target.value)}
				/>
			</label>

			<p style={mutedStyle}>
				Se o nome for igual ao de um exercício que já existe, ele é
				reaproveitado.
			</p>

			{error ? <p role="alert">{error}</p> : null}

			<button type="submit" className="button">
				Salvar dia
			</button>
			<button
				type="button"
				className="button button-secondary"
				onClick={onCancel}
			>
				Cancelar
			</button>
		</form>
	);
}
