import { db } from "./db";
import type { Exercise } from "./types";

function builtIn(id: string, name: string, muscleGroup: string): Exercise {
	return { id, name, muscleGroup, isCustom: false, updatedAt: 0 };
}

export const BUILT_IN_EXERCISES: Exercise[] = [
	builtIn("supino-reto", "Supino reto", "Peito"),
	builtIn("supino-inclinado", "Supino inclinado", "Peito"),
	builtIn("crucifixo", "Crucifixo", "Peito"),
	builtIn("crossover", "Crossover", "Peito"),
	builtIn("puxada-frente", "Puxada na frente", "Costas"),
	builtIn("remada-curvada", "Remada curvada", "Costas"),
	builtIn("remada-baixa", "Remada baixa", "Costas"),
	builtIn("barra-fixa", "Barra fixa", "Costas"),
	builtIn("desenvolvimento", "Desenvolvimento", "Ombro"),
	builtIn("elevacao-lateral", "Elevação lateral", "Ombro"),
	builtIn("crucifixo-inverso", "Crucifixo inverso", "Ombro"),
	builtIn("rosca-direta", "Rosca direta", "Bíceps"),
	builtIn("rosca-martelo", "Rosca martelo", "Bíceps"),
	builtIn("rosca-scott", "Rosca Scott", "Bíceps"),
	builtIn("triceps-polia", "Tríceps na polia", "Tríceps"),
	builtIn("triceps-testa", "Tríceps testa", "Tríceps"),
	builtIn("mergulho", "Mergulho", "Tríceps"),
	builtIn("agachamento", "Agachamento", "Pernas"),
	builtIn("leg-press", "Leg press", "Pernas"),
	builtIn("cadeira-extensora", "Cadeira extensora", "Pernas"),
	builtIn("mesa-flexora", "Mesa flexora", "Pernas"),
	builtIn("stiff", "Stiff", "Pernas"),
	builtIn("panturrilha-em-pe", "Panturrilha em pé", "Pernas"),
];

export async function seedExercises(): Promise<void> {
	await db.exercises.bulkPut(BUILT_IN_EXERCISES);
}
