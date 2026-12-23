import { type FormEvent, useState } from "react";
import { Button } from "../components/Button";
import { parseExerciseLines } from "../domain/exerciseLines";
import { cleanName } from "../domain/exerciseName";

const FIELD =
	"w-full rounded-[14px] border border-claro/50 bg-claro/10 px-4 py-3 text-base text-texto placeholder:text-claro/60 focus-visible:border-claro focus-visible:outline-2 focus-visible:outline-claro";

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
		<form onSubmit={handleSubmit} className="grid gap-4 px-5 py-6 text-texto">
			<h1 className="font-display text-4xl font-bold leading-none">
				Dia da ficha
			</h1>

			<label className="grid gap-1.5 text-sm text-claro">
				Nome do dia
				<input
					className={FIELD}
					value={name}
					placeholder="Ex.: Costas e bíceps"
					onChange={(event) => setName(event.target.value)}
				/>
			</label>

			<label className="grid gap-1.5 text-sm text-claro">
				Exercícios (um por linha)
				<textarea
					className={`${FIELD} min-h-40`}
					value={exercises}
					placeholder={"Remada curvada\nRosca direta"}
					onChange={(event) => setExercises(event.target.value)}
				/>
			</label>

			<p className="text-sm text-claro">
				Se o nome for igual ao de um exercício que já existe, ele é
				reaproveitado.
			</p>

			{error ? (
				<p role="alert" className="text-sm font-semibold text-texto">
					{error}
				</p>
			) : null}

			<Button type="submit">Salvar dia</Button>
			<Button variant="secondary" onClick={onCancel}>
				Cancelar
			</Button>
		</form>
	);
}
