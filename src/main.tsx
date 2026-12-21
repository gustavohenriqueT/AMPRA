import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./app/theme.css";
import App from "./App.tsx";
import { db } from "./data/db";
import * as repo from "./data/repo/workoutRepo";
import "./app/tailwind.css";
import { UpdatePrompt } from "./components/UpdatePrompt";

import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import { renderShareCard } from "./share/renderShareCard";

Object.assign(window, { db, repo, renderShareCard });

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
		<UpdatePrompt />
	</StrictMode>,
);
