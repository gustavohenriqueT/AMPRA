export function weekGoalLabel(count: number, goal: number): string {
	const trainings = goal === 1 ? "treino" : "treinos";
	const remaining = Math.max(goal - count, 0);

	if (remaining === 0) {
		return `Meta de ${goal} ${trainings} na semana batida`;
	}

	return `${count} de ${goal} ${trainings} esta semana · falta ${remaining} para bater a meta`;
}
