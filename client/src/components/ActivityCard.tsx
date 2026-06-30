import { Link } from "react-router-dom";
import { Activity } from "../types";

const TYPE_LABEL: Record<Activity["type"], string> = {
  HIKE: "Hike",
  RUN: "Run",
  RIDE: "Ride",
};

const TYPE_ICON: Record<Activity["type"], string> = {
  HIKE: "▲",
  RUN: "→",
  RIDE: "◯",
};

export function ActivityCard({ activity }: { activity: Activity }) {
  const date = new Date(activity.date).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link
      to={`/activities/${activity.id}`}
      className="group block bg-paper border border-charcoal/10 rounded-lg p-5 hover:border-moss/50 hover:shadow-md transition-all"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-moss mb-1">
            <span>{TYPE_ICON[activity.type]}</span>
            <span>{TYPE_LABEL[activity.type]}</span>
            <span className="text-charcoal/40">·</span>
            <span className="text-charcoal/50">{date}</span>
          </div>
          <h3 className="font-display text-xl text-forest group-hover:text-clay transition-colors">
            {activity.title}
          </h3>
        </div>
      </div>

      <div className="mt-4 flex gap-6 font-mono text-sm text-charcoal/70">
        <div>
          <div className="text-lg text-forest">{activity.distanceKm.toFixed(1)}</div>
          <div className="text-xs uppercase tracking-wide text-charcoal/40">km</div>
        </div>
        <div>
          <div className="text-lg text-forest">{activity.durationMin}</div>
          <div className="text-xs uppercase tracking-wide text-charcoal/40">min</div>
        </div>
        {activity.elevationGainM ? (
          <div>
            <div className="text-lg text-forest">{Math.round(activity.elevationGainM)}</div>
            <div className="text-xs uppercase tracking-wide text-charcoal/40">m gain</div>
          </div>
        ) : null}
      </div>
    </Link>
  );
}
