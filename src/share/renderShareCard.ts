import { APP_NAME } from "../app/config";
import { FLAME, TROPHY } from "../components/icons";
import { coverCrop } from "../domain/coverCrop";

export type ShareCardData = {
	title: string;
	dateLabel: string;
	duration: string;
	volume: string;
	sets: string;
	prLabel?: string;
	streakLabel?: string;
};

const WIDTH = 1080;
const HEIGHT = 1920;

const COLORS = {
	escuro: "#112E31",
	claro: "#80C8CF",
	destaque: "#F2D155",
	foto: "#1B4E52",
	branco: "#FFFFFF",
};

const PANEL = { x: 48, width: 984, pad: 56, bottom: 64, radius: 56 };
const PILL = { height: 88, gap: 20, icon: 44, padX: 36, iconGap: 16 };
const ROW = { title: 92, timer: 340, stats: 416, statValue: 100, pills: 564 };

type Pill = { text: string; icon: string; filled: boolean };

async function loadFonts() {
	await Promise.all([
		document.fonts.load('800 288px "Barlow Condensed"'),
		document.fonts.load('700 104px "Barlow Condensed"'),
		document.fonts.load("600 36px Inter"),
		document.fonts.load("500 32px Inter"),
	]);
}

function fitSize(
	ctx: CanvasRenderingContext2D,
	font: (size: number) => string,
	text: string,
	size: number,
	maxWidth: number,
) {
	ctx.font = font(size);
	const width = ctx.measureText(text).width;
	return width <= maxWidth ? size : Math.floor((size * maxWidth) / width);
}

function drawIcon(
	ctx: CanvasRenderingContext2D,
	path: string,
	x: number,
	y: number,
	size: number,
	color: string,
) {
	ctx.save();
	ctx.translate(x, y);
	ctx.scale(size / 256, size / 256);
	ctx.fillStyle = color;
	ctx.fill(new Path2D(path));
	ctx.restore();
}

function drawBackground(ctx: CanvasRenderingContext2D, photo?: ImageBitmap) {
	ctx.fillStyle = COLORS.foto;
	ctx.fillRect(0, 0, WIDTH, HEIGHT);

	if (photo) {
		const crop = coverCrop(photo, { width: WIDTH, height: HEIGHT });
		ctx.drawImage(
			photo,
			crop.x,
			crop.y,
			crop.width,
			crop.height,
			0,
			0,
			WIDTH,
			HEIGHT,
		);
	}

	const shade = ctx.createLinearGradient(0, 0, 0, 360);
	shade.addColorStop(0, "rgba(17, 46, 49, 0.6)");
	shade.addColorStop(1, "rgba(17, 46, 49, 0)");
	ctx.fillStyle = shade;
	ctx.fillRect(0, 0, WIDTH, 360);
}

function drawHeader(ctx: CanvasRenderingContext2D, data: ShareCardData) {
	ctx.save();
	ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
	ctx.shadowBlur = 12;
	ctx.fillStyle = COLORS.branco;
	ctx.textBaseline = "alphabetic";

	ctx.textAlign = "left";
	ctx.font = '800 64px "Barlow Condensed"';
	ctx.fillText(APP_NAME.toUpperCase(), 64, 112);

	ctx.textAlign = "right";
	ctx.font = "600 40px Inter";
	ctx.fillText(data.dateLabel, WIDTH - 64, 112);
	ctx.restore();
}

function drawStat(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	label: string,
	value: string,
	unit?: string,
) {
	ctx.textAlign = "left";
	ctx.textBaseline = "alphabetic";
	ctx.fillStyle = COLORS.claro;
	ctx.font = "500 32px Inter";
	ctx.fillText(label, x, y);

	ctx.fillStyle = COLORS.branco;
	ctx.font = '700 104px "Barlow Condensed"';
	ctx.fillText(value, x, y + ROW.statValue);

	if (unit) {
		const width = ctx.measureText(value).width;
		ctx.fillStyle = COLORS.claro;
		ctx.font = "500 40px Inter";
		ctx.fillText(unit, x + width + 12, y + ROW.statValue);
	}
}

function drawPill(
	ctx: CanvasRenderingContext2D,
	pill: Pill,
	x: number,
	y: number,
	maxWidth: number,
) {
	const font = (size: number) => `600 ${size}px Inter`;
	const extras = PILL.padX * 2 + PILL.icon + PILL.iconGap;
	const size = fitSize(ctx, font, pill.text, 36, maxWidth - extras);
	ctx.font = font(size);
	const width = extras + ctx.measureText(pill.text).width;
	const color = pill.filled ? COLORS.escuro : COLORS.destaque;

	ctx.beginPath();
	ctx.roundRect(x, y, width, PILL.height, PILL.height / 2);
	if (pill.filled) {
		ctx.fillStyle = COLORS.destaque;
		ctx.fill();
	} else {
		ctx.lineWidth = 4;
		ctx.strokeStyle = COLORS.destaque;
		ctx.stroke();
	}

	const iconY = y + (PILL.height - PILL.icon) / 2;
	drawIcon(ctx, pill.icon, x + PILL.padX, iconY, PILL.icon, color);

	ctx.fillStyle = color;
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	const textX = x + PILL.padX + PILL.icon + PILL.iconGap;
	ctx.fillText(pill.text, textX, y + PILL.height / 2);
}

function drawPanel(ctx: CanvasRenderingContext2D, data: ShareCardData) {
	const pills: Pill[] = [];
	if (data.prLabel) {
		pills.push({ text: data.prLabel, icon: TROPHY, filled: true });
	}
	if (data.streakLabel) {
		pills.push({ text: data.streakLabel, icon: FLAME, filled: false });
	}

	const count = pills.length;
	const contentBottom =
		count === 0
			? ROW.stats + ROW.statValue
			: ROW.pills + count * PILL.height + (count - 1) * PILL.gap;
	const height = contentBottom + PANEL.pad;
	const top = HEIGHT - PANEL.bottom - height;
	const left = PANEL.x + PANEL.pad;
	const inner = PANEL.width - PANEL.pad * 2;

	ctx.fillStyle = "rgba(17, 46, 49, 0.66)";
	ctx.beginPath();
	ctx.roundRect(PANEL.x, top, PANEL.width, height, PANEL.radius);
	ctx.fill();

	ctx.textAlign = "left";
	ctx.textBaseline = "alphabetic";

	const titleFont = (size: number) => `600 ${size}px Inter`;
	const title = data.title.toUpperCase();
	ctx.fillStyle = COLORS.claro;
	ctx.font = titleFont(fitSize(ctx, titleFont, title, 36, inner));
	ctx.fillText(title, left, top + ROW.title);

	const timerFont = (size: number) => `800 ${size}px "Barlow Condensed"`;
	const timerSize = fitSize(ctx, timerFont, data.duration, 288, inner);
	ctx.fillStyle = COLORS.branco;
	ctx.font = timerFont(timerSize);
	ctx.fillText(data.duration, left, top + ROW.timer);

	const middle = PANEL.x + PANEL.width / 2;
	drawStat(ctx, left, top + ROW.stats, "VOLUME", data.volume, "kg");
	drawStat(ctx, middle, top + ROW.stats, "SÉRIES", data.sets);

	for (const [index, pill] of pills.entries()) {
		const y = top + ROW.pills + index * (PILL.height + PILL.gap);
		drawPill(ctx, pill, left, y, inner);
	}
}

function toBlob(canvas: HTMLCanvasElement): Promise<Blob> {
	return new Promise((resolve, reject) => {
		canvas.toBlob((blob) => {
			if (blob) {
				resolve(blob);
			} else {
				reject(new Error("Não foi possível gerar a imagem"));
			}
		}, "image/png");
	});
}

export async function renderShareCard(
	data: ShareCardData,
	photo?: ImageBitmap,
): Promise<Blob> {
	await loadFonts();

	const canvas = document.createElement("canvas");
	canvas.width = WIDTH;
	canvas.height = HEIGHT;
	const ctx = canvas.getContext("2d");
	if (!ctx) {
		throw new Error("Canvas indisponível neste navegador");
	}

	drawBackground(ctx, photo);
	drawHeader(ctx, data);
	drawPanel(ctx, data);

	return toBlob(canvas);
}
