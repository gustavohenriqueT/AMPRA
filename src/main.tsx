import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./app/theme.css";
import App from "./App.tsx";
import { db } from "./data/db";
import * as repo from "./data/repo/workoutRepo";
import { seedExercises } from "./data/seed";

seedExercises().catch(console.error);

Object.assign(window, { db, repo });

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
