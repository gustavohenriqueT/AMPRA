import { useEffect, useState } from "react";
import type { RoutineDay } from "../data/types";
import { namesForIds } from "../domain/exerciseLines";
import { useRoutineStore } from "../state/routineStore";
import { RoutineDayForm } from "./RoutineDayForm";
import { cardStyle, mutedStyle, titleStyle } from "./styles";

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
		<div style={{ padding: 24, display: "grid", gap: 16 }}>
			<h1 style={titleStyle}>Minha ficha</h1>

			{days.length === 0 ? (
				<p style={mutedStyle}>Nenhum dia cadastrado ainda.</p>
			) : null}

			{days.map((day) => (
				<section
					key={day.id}
					style={{ ...cardStyle, display: "grid", gap: 12 }}
				>
					<strong>{day.name}</strong>
					<p style={mutedStyle}>
						{namesForIds(day.exerciseIds, exercises).join(", ")}
					</p>
					<button
						type="button"
						className="button button-secondary"
						onClick={() => setEditing(day)}
					>
						Editar
					</button>
					<button
						type="button"
						className="button button-secondary"
						onClick={() => handleRemove(day)}
					>
						Excluir
					</button>
				</section>
			))}

			<button
				type="button"
				className="button"
				onClick={() => setEditing("new")}
			>
				Adicionar dia
			</button>
			<button
				type="button"
				className="button button-secondary"
				onClick={onBack}
			>
				Voltar
			</button>
		</div>
	);
}
