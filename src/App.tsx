import { useEffect, useState } from "react";
import { BottomNav, type Tab } from "./components/BottomNav";
import { HomeScreen } from "./screens/HomeScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { ProgressScreen } from "./screens/ProgressScreen";
import { RoutineScreen } from "./screens/RoutineScreen";
import { SummaryScreen } from "./screens/SummaryScreen";
import { WorkoutScreen } from "./screens/WorkoutScreen";
import { useWorkoutStore } from "./state/workoutStore";

function App() {
	const active = useWorkoutStore((state) => state.active);
	const loaded = useWorkoutStore((state) => state.loaded);
	const load = useWorkoutStore((state) => state.load);
	const start = useWorkoutStore((state) => state.start);
	const finished = useWorkoutStore((state) => state.finished);
	const [tab, setTab] = useState<Tab>("home");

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
		<>
			<main className="pb-24 standalone:pb-32">
				{tab === "home" ? (
					<HomeScreen
						onStart={start}
						onOpenRoutine={() => setTab("workouts")}
					/>
				) : null}
				{tab === "workouts" ? (
					<RoutineScreen onBack={() => setTab("home")} />
				) : null}
				{tab === "progress" ? <ProgressScreen /> : null}
				{tab === "profile" ? <ProfileScreen /> : null}
			</main>
			<BottomNav current={tab} onChange={setTab} />
		</>
	);
}

export default App;
