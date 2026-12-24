export type ShareResult = "shared" | "downloaded" | "cancelled";

function download(blob: Blob, fileName: string) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = fileName;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function shareFile(
	blob: Blob,
	fileName: string,
): Promise<ShareResult> {
	const file = new File([blob], fileName, { type: blob.type });

	if (!navigator.canShare?.({ files: [file] })) {
		download(blob, fileName);
		return "downloaded";
	}

	try {
		await navigator.share({ files: [file] });
		return "shared";
	} catch (error) {
		if (error instanceof DOMException && error.name === "AbortError") {
			return "cancelled";
		}
		throw error;
	}
}
