import { StatsSummary as StatsSummaryType } from "../types";
import { ElevationLine } from "./ElevationLine";

export function StatsSummary({ stats }: { stats: StatsSummaryType }) {
  const hours = Math.floor(stats.totalDurationMin / 60);
  const mins = stats.totalDurationMin % 60;

  const items = [
    { label: "Distance", value: stats.totalDistanceKm.toFixed(1), unit: "km" },
    { label: "Time", value: hours > 0 ? `${hours}h ${mins}m` : `${mins}m`, unit: "" },
    { label: "Elevation", value: Math.round(stats.totalElevationGainM).toLocaleString(), unit: "m" },
    { label: "Activities", value: String(stats.activityCount), unit: "" },
  ];

  return (
    <div className="relative bg-forest text-paper rounded-xl overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 opacity-20">
        <ElevationLine className="w-full h-10" color="#FAF8F3" />
      </div>
      <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-6 p-6">
        {items.map((item) => (
          <div key={item.label}>
            <div className="font-mono text-2xl sm:text-3xl">
              {item.value}
              {item.unit && <span className="text-base text-paper/60 ml-1">{item.unit}</span>}
            </div>
            <div className="text-xs uppercase tracking-wider text-paper/60 mt-1">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
