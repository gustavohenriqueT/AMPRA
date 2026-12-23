import { useEffect } from "react";
import { RecordsCard } from "../components/RecordsCard";
import { WeeklyVolumeCard } from "../components/WeeklyVolumeCard";
import { percentChange, volumeChangeLabel } from "../domain/volumeChange";
import { weeklyVolumes } from "../domain/weeklyVolume";
import { useProgressStore } from "../state/progressStore";
import { useVolumeStore } from "../state/volumeStore";

const WEEKS = 8;
const RECENT_RECORDS = 3;

export function ProgressScreen() {
	const volumes = useVolumeStore((state) => state.volumes);
	const volumesLoaded = useVolumeStore((state) => state.loaded);
	const loadVolumes = useVolumeStore((state) => state.load);
	const records = useProgressStore((state) => state.records);
	const recordsLoaded = useProgressStore((state) => state.loaded);
	const loadRecords = useProgressStore((state) => state.load);

	useEffect(() => {
		loadVolumes();
		loadRecords();
	}, [loadVolumes, loadRecords]);

	if (!volumesLoaded || !recordsLoaded) {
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
		</div>
	);
}
