import { useRegisterSW } from "virtual:pwa-register/react";

const CHECK_EVERY_MS = 60 * 60 * 1000;

export function UpdatePrompt() {
	const {
		needRefresh: [needRefresh, setNeedRefresh],
		updateServiceWorker,
	} = useRegisterSW({
		onRegisteredSW(_url, registration) {
			if (!registration) {
				return;
			}

			const check = () => {
				registration.update().catch(() => undefined);
			};

			setInterval(check, CHECK_EVERY_MS);
			document.addEventListener("visibilitychange", () => {
				if (document.visibilityState === "visible") {
					check();
				}
			});
		},
	});

	if (!needRefresh) {
		return null;
	}

	return (
		<div
			role="status"
			className="fixed inset-x-4 top-4 z-10 flex items-center justify-between gap-3 rounded-2xl border border-claro bg-surface px-4 py-3 standalone:top-12"
		>
			<p className="text-sm text-texto">Nova versão disponível</p>
			<div className="flex gap-2">
				<button
					type="button"
					onClick={() => setNeedRefresh(false)}
					className="rounded-lg px-3 py-1.5 text-sm text-claro"
				>
					Depois
				</button>
				<button
					type="button"
					onClick={() => updateServiceWorker(true)}
					className="rounded-lg bg-principal px-3 py-1.5 text-sm font-medium text-texto"
				>
					Atualizar
				</button>
			</div>
		</div>
	);
}
