export type Size = { width: number; height: number };

export type CropRect = {
	x: number;
	y: number;
	width: number;
	height: number;
};

export function coverCrop(source: Size, target: Size): CropRect {
	const scale = Math.max(
		target.width / source.width,
		target.height / source.height,
	);
	const width = target.width / scale;
	const height = target.height / scale;

	return {
		x: (source.width - width) / 2,
		y: (source.height - height) / 2,
		width,
		height,
	};
}
