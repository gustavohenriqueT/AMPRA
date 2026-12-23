import { useEffect, useState } from "react";
import { HistoryLink } from "../components/HistoryLink";
import { RecordsCard } from "../components/RecordsCard";
import { WeeklyVolumeCard } from "../components/WeeklyVolumeCard";
import { percentChange, volumeChangeLabel } from "../domain/volumeChange";
import { weeklyVolumes } from "../domain/weeklyVolume";
import { useHistoryStore } from "../state/historyStore";
import { useProgressStore } from "../state/progressStore";
import { useVolumeStore } from "../state/volumeStore";
import { HistoryScreen } from "./HistoryScreen";

const WEEKS = 8;
const RECENT_RECORDS = 3;

export function ProgressScreen() {
	const [showHistory, setShowHistory] = useState(false);
	const volumes = useVolumeStore((state) => state.volumes);
	const volumesLoaded = useVolumeStore((state) => state.loaded);
	const loadVolumes = useVolumeStore((state) => state.load);
	const records = useProgressStore((state) => state.records);
	const recordsLoaded = useProgressStore((state) => state.loaded);
	const loadRecords = useProgressStore((state) => state.load);
	const historyCount = useHistoryStore((state) => state.items.length);
	const historyLoaded = useHistoryStore((state) => state.loaded);
	const loadHistory = useHistoryStore((state) => state.load);

	useEffect(() => {
		loadVolumes();
		loadRecords();
		loadHistory();
	}, [loadVolumes, loadRecords, loadHistory]);

	if (showHistory) {
		return <HistoryScreen onBack={() => setShowHistory(false)} />;
	}

	if (!volumesLoaded || !recordsLoaded || !historyLoaded) {
		return null;
	}

	const weeks = weeklyVolumes(volumes, Date.now(), WEEKS);
	const current = weeks.at(-1)?.volumeKg ?? 0;
	const previous = weeks.at(-2)?.volumeKg ?? 0;
	const changeLabel = volumeChangeLabel(percentChange(current, previous));

	return (
		<div className="grid gap-3.5 px-5 pb-6 pt-4 text-texto">
			<h1 className="mt-2.5 font-display text-[44px] font-extrabold leading-none">
				Progresso
			</h1>

			<WeeklyVolumeCard weeks={weeks} changeLabel={changeLabel} />
			<RecordsCard
				records={records.slice(0, RECENT_RECORDS)}
				total={records.length}
			/>
			<HistoryLink count={historyCount} onClick={() => setShowHistory(true)} />
		</div>
	);
}
