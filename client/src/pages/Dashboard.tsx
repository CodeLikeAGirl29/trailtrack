import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import { Activity, StatsSummary as StatsSummaryType } from "../types";
import { ActivityCard } from "../components/ActivityCard";
import { StatsSummary } from "../components/StatsSummary";
import { useAuth } from "../hooks/useAuth";

type FilterType = "ALL" | "HIKE" | "RUN" | "RIDE";

export function Dashboard() {
  const { user, logout } = useAuth();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [stats, setStats] = useState<StatsSummaryType | null>(null);
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const query = filter === "ALL" ? "" : `?type=${filter}`;
        const [activitiesRes, statsRes] = await Promise.all([
          api.get<Activity[]>(`/activities${query}`),
          api.get<StatsSummaryType>("/stats/summary?period=month"),
        ]);
        if (!cancelled) {
          setActivities(activitiesRes);
          setStats(statsRes);
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [filter]);

  return (
    <div className="min-h-screen pb-16">
      <header className="border-b border-charcoal/10 bg-paper/60">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="font-display text-2xl text-forest">TrailTrack</h1>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-charcoal/60">{user?.name}</span>
            <button onClick={logout} className="text-clay hover:underline">
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 mt-8 space-y-8">
        {stats && <StatsSummary stats={stats} />}

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {(["ALL", "HIKE", "RUN", "RIDE"] as FilterType[]).map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  filter === t ? "bg-moss text-paper" : "bg-paper text-charcoal/60 border border-charcoal/15 hover:border-moss/50"
                }`}
              >
                {t === "ALL" ? "All" : t.charAt(0) + t.slice(1).toLowerCase() + "s"}
              </button>
            ))}
          </div>
          <Link
            to="/activities/new"
            className="bg-clay text-paper rounded-md px-4 py-2 text-sm font-medium hover:bg-clay/90 transition-colors"
          >
            + Log activity
          </Link>
        </div>

        {error && <p className="text-clay text-sm">{error}</p>}

        {loading ? (
          <p className="text-charcoal/50 text-sm">Loading…</p>
        ) : activities.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-charcoal/20 rounded-xl">
            <p className="font-display text-xl text-forest mb-1">No activities yet</p>
            <p className="text-charcoal/50 text-sm mb-4">Log your first hike, run, or ride to start your journal.</p>
            <Link to="/activities/new" className="text-clay hover:underline text-sm font-medium">
              Log an activity →
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {activities.map((a) => (
              <ActivityCard key={a.id} activity={a} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
