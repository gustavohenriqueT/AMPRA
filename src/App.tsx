import { useEffect } from "react";
import { HomeScreen } from "./screens/HomeScreen";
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
		<main>
			<HomeScreen onStart={() => start("Treino de teste")} />
		</main>
	);
}

export default App;
