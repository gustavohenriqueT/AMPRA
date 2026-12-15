import { useEffect } from "react";
import { APP_NAME } from "./app/config";
import { elapsedMs, formatDuration } from "./domain/timer";
import { useNow } from "./hooks/useNow";
import { useWorkoutStore } from "./state/workoutStore";

function App() {
	const { active, loaded, load, start, finish } = useWorkoutStore();
	const now = useNow();

	useEffect(() => {
		load();
	}, [load]);

	if (!loaded) {
		return null;
	}

	return (
		<main style={{ padding: 24 }}>
			<h1 style={{ color: "var(--color-text)" }}>{APP_NAME}</h1>
			{active ? (
				<>
					<p style={{ color: "var(--color-claro)" }}>{active.title}</p>
					<p style={{ fontSize: 48 }}>
						{formatDuration(elapsedMs(active.startedAt, now))}
					</p>
					<button type="button" onClick={finish}>
						Finalizar
					</button>
				</>
			) : (
				<button type="button" onClick={() => start("Treino de teste")}>
					Iniciar treino
				</button>
			)}
		</main>
	);
}

export default App;
