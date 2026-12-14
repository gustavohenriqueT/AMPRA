import { APP_NAME } from "./app/config";

export default function App() {
	return (
		<main style={{ padding: 24 }}>
			<h1 style={{ color: "var(--color-text)" }}>{APP_NAME}</h1>
			<p style={{ color: "var(--color-claro)" }}>Pronto para treinar?</p>
		</main>
	);
}
