import { type ChangeEvent, useEffect, useState } from "react";
import { CloseButton } from "../components/CloseButton";
import { renderShareCard, type ShareCardData } from "../share/renderShareCard";
import { shareImage } from "../share/shareImage";

type Props = {
	data: ShareCardData;
	onClose: () => void;
};

type Card = { blob: Blob; url: string };

export function ShareScreen({ data, onClose }: Props) {
	const [photo, setPhoto] = useState<ImageBitmap>();
	const [card, setCard] = useState<Card>();
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		let cancelled = false;
		let url: string | undefined;

		renderShareCard(data, photo)
			.then((blob) => {
				if (cancelled) {
					return;
				}
				url = URL.createObjectURL(blob);
				setCard({ blob, url });
			})
			.catch(() => {
				if (!cancelled) {
					setError("Não foi possível gerar o cartão");
				}
			});

		return () => {
			cancelled = true;
			if (url) {
				URL.revokeObjectURL(url);
			}
		};
	}, [data, photo]);

	async function pickPhoto(event: ChangeEvent<HTMLInputElement>) {
		const input = event.target;
		const file = input.files?.[0];
		input.value = "";
		if (!file) {
			return;
		}
		try {
			setPhoto(
				await createImageBitmap(file, { imageOrientation: "from-image" }),
			);
			setError("");
		} catch {
			setError("Não foi possível abrir essa foto");
		}
	}

	async function share() {
		if (!card || busy) {
			return;
		}
		setBusy(true);
		try {
			await shareImage(card.blob, "ampra-treino.png");
		} catch {
			setError("Não foi possível compartilhar");
		} finally {
			setBusy(false);
		}
	}

	return (
		<div className="fixed inset-0 z-20 flex flex-col gap-4 bg-escuro px-5 pb-6 pt-5 standalone:pb-8 standalone:pt-12">
			<div className="flex justify-end">
				<CloseButton onClick={onClose} />
			</div>

			<div className="flex min-h-0 flex-1 items-center justify-center">
				{card ? (
					<img
						src={card.url}
						alt="Prévia do cartão de compartilhar"
						className="max-h-full max-w-full rounded-2xl"
					/>
				) : (
					<p className="text-sm text-claro">Gerando cartão…</p>
				)}
			</div>

			{error && (
				<p role="alert" className="text-center text-sm text-claro">
					{error}
				</p>
			)}

			<div className="flex flex-col gap-3">
				<label className="cursor-pointer rounded-2xl border border-borda bg-surface py-4 text-center text-claro">
					{photo ? "Trocar foto" : "Escolher foto"}
					<input
						type="file"
						accept="image/*"
						onChange={pickPhoto}
						className="sr-only"
					/>
				</label>
				<button
					type="button"
					onClick={share}
					disabled={!card || busy}
					className="rounded-2xl bg-principal py-4 font-medium text-texto disabled:opacity-50"
				>
					Compartilhar
				</button>
			</div>
		</div>
	);
}
