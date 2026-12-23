import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import type { RoutineDay } from "../data/types";
import { namesForIds } from "../domain/exerciseLines";
import { useRoutineStore } from "../state/routineStore";
import { RoutineDayForm } from "./RoutineDayForm";

type Editing = RoutineDay | "new" | null;

type Props = { onBack: () => void };

export function RoutineScreen({ onBack }: Props) {
	const { days, exercises, loaded, load, addDay, updateDay, removeDay } =
		useRoutineStore();
	const [editing, setEditing] = useState<Editing>(null);

	useEffect(() => {
		load();
	}, [load]);

	if (!loaded) {
		return null;
	}

	if (editing !== null) {
		const day = editing === "new" ? undefined : editing;

		return (
			<RoutineDayForm
				initialName={day?.name ?? ""}
				initialExercises={
					day ? namesForIds(day.exerciseIds, exercises).join("\n") : ""
				}
				onSave={async (name, exerciseNames) => {
					if (day) {
						await updateDay(day.id, name, exerciseNames);
					} else {
						await addDay(name, exerciseNames);
					}

					setEditing(null);
				}}
				onCancel={() => setEditing(null)}
			/>
		);
	}

	function handleRemove(day: RoutineDay) {
		if (window.confirm(`Excluir "${day.name}" da ficha?`)) {
			removeDay(day.id);
		}
	}

	return (
		<div className="grid gap-4 px-5 py-6 text-texto">
			<h1 className="font-display text-4xl font-bold leading-none">
				Minha ficha
			</h1>

			{days.length === 0 ? (
				<p className="rounded-2xl border border-dashed border-borda p-6 text-center text-claro">
					Nenhum dia cadastrado ainda.
				</p>
			) : null}

			{days.map((day) => (
				<section
					key={day.id}
					className="grid gap-3 rounded-2xl border border-borda bg-surface p-4"
				>
					<div>
						<h2 className="font-display text-2xl font-bold leading-tight">
							{day.name}
						</h2>
						<p className="mt-1 text-sm text-claro">
							{namesForIds(day.exerciseIds, exercises).join(", ")}
						</p>
					</div>
					<div className="grid grid-cols-2 gap-2.5">
						<Button
							variant="secondary"
							size="sm"
							onClick={() => setEditing(day)}
						>
							Editar
						</Button>
						<Button
							variant="secondary"
							size="sm"
							onClick={() => handleRemove(day)}
						>
							Excluir
						</Button>
					</div>
				</section>
			))}

			<Button onClick={() => setEditing("new")}>Adicionar dia</Button>
			<Button variant="secondary" onClick={onBack}>
				Voltar
			</Button>
		</div>
	);
}
