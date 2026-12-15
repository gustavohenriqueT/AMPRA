import { useEffect } from "react";
import { APP_NAME } from "./app/config";
import { SummaryScreen } from "./screens/SummaryScreen";
import { WorkoutScreen } from "./screens/WorkoutScreen";
import { useWorkoutStore } from "./state/workoutStore";

function App() {
	const active = useWorkoutStore((state) => state.active);
	const loaded = useWorkoutStore((state) => state.loaded);
	const load = useWorkoutStore((state) => state.load);
	const start = useWorkoutStore((state) => state.start);
	const finished = useWorkoutStore((state) => state.finished);

	useEffect(() => {
		load();
	}, [load]);

	if (!loaded) {
		return null;
	}

	if (finished) {
		return <SummaryScreen />;
	}

	if (active) {
		return <WorkoutScreen />;
	}

	return (
		<main style={{ padding: 24 }}>
			<h1 style={{ color: "var(--color-text)" }}>{APP_NAME}</h1>
			<button
				type="button"
				className="button"
				onClick={() => start("Treino de teste")}
			>
				Iniciar treino
			</button>
		</main>
	);
}

export default App;
