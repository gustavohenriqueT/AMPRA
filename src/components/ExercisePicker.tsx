import { useState } from "react";
import type { Exercise } from "../data/types";
import { cleanName, normalizeName } from "../domain/exerciseName";

type Props = {
	exercises: Exercise[];
	onPick: (name: string) => void;
	onClose: () => void;
};

export function ExercisePicker({ exercises, onPick, onClose }: Props) {
	const [query, setQuery] = useState("");

	const key = normalizeName(query);
	const typed = cleanName(query);
	const exact = exercises.some(
		(exercise) => normalizeName(exercise.name) === key,
	);
	const matches = exercises
		.filter((exercise) => normalizeName(exercise.name).includes(key))
		.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
		.slice(0, 30);

	return (
		<dialog
			open
			aria-label="Escolher exercício"
			className="fixed inset-0 z-10 m-0 flex h-full w-full max-w-none flex-col gap-3 border-0 bg-escuro p-5 text-texto"
		>
			<div className="flex items-center gap-2">
				<input
					aria-label="Buscar ou criar exercício"
					placeholder="Buscar ou criar exercício"
					value={query}
					onChange={(event) => setQuery(event.target.value)}
					className="h-12 min-w-0 flex-1 rounded-xl border border-borda bg-surface px-4 text-[17px] outline-none focus:border-claro"
				/>
				<button
					type="button"
					onClick={onClose}
					className="h-12 px-3 text-claro"
				>
					Fechar
				</button>
			</div>

			<ul className="flex flex-col gap-1 overflow-y-auto">
				{typed !== "" && !exact ? (
					<li>
						<button
							type="button"
							onClick={() => onPick(typed)}
							className="flex h-12 w-full items-center rounded-xl bg-principal/20 px-3 text-left text-base font-semibold"
						>
							Criar “{typed}”
						</button>
					</li>
				) : null}
				{matches.map((exercise) => (
					<li key={exercise.id}>
						<button
							type="button"
							onClick={() => onPick(exercise.name)}
							className="flex h-12 w-full items-center rounded-xl px-3 text-left text-base active:bg-surface"
						>
							{exercise.name}
						</button>
					</li>
				))}
			</ul>
		</dialog>
	);
}
