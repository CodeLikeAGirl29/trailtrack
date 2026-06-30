import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";
import { Activity } from "../types";

const TYPE_LABEL: Record<Activity["type"], string> = {
  HIKE: "Hike",
  RUN: "Run",
  RIDE: "Ride",
};

export function ActivityDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await api.get<Activity>(`/activities/${id}`);
        if (!cancelled) setActivity(data);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load activity");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleDelete() {
    if (!activity || !confirm("Delete this activity? This can't be undone.")) return;
    await api.delete(`/activities/${activity.id}`);
    navigate("/");
  }

  if (loading) return <p className="max-w-2xl mx-auto px-6 mt-8 text-charcoal/50 text-sm">Loading…</p>;
  if (error) return <p className="max-w-2xl mx-auto px-6 mt-8 text-clay text-sm">{error}</p>;
  if (!activity) return null;

  const date = new Date(activity.date).toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="min-h-screen pb-16">
      <header className="border-b border-charcoal/10 bg-paper/60">
        <div className="max-w-2xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link to="/" className="text-sm text-charcoal/50 hover:text-moss">
            ← Back
          </Link>
          <button onClick={handleDelete} className="text-sm text-clay hover:underline">
            Delete
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 mt-8">
        <div className="text-xs font-mono uppercase tracking-wider text-moss mb-2">
          {TYPE_LABEL[activity.type]} · {date}
        </div>
        <h1 className="font-display text-3xl text-forest mb-6">{activity.title}</h1>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-paper border border-charcoal/10 rounded-lg p-4">
            <div className="font-mono text-2xl text-forest">{activity.distanceKm.toFixed(1)}</div>
            <div className="text-xs uppercase tracking-wide text-charcoal/40">km</div>
          </div>
          <div className="bg-paper border border-charcoal/10 rounded-lg p-4">
            <div className="font-mono text-2xl text-forest">{activity.durationMin}</div>
            <div className="text-xs uppercase tracking-wide text-charcoal/40">minutes</div>
          </div>
          <div className="bg-paper border border-charcoal/10 rounded-lg p-4">
            <div className="font-mono text-2xl text-forest">
              {activity.elevationGainM ? Math.round(activity.elevationGainM) : "—"}
            </div>
            <div className="text-xs uppercase tracking-wide text-charcoal/40">m gain</div>
          </div>
        </div>

        {activity.notes && (
          <div className="bg-paper border border-charcoal/10 rounded-lg p-5">
            <h2 className="text-xs uppercase tracking-wide text-charcoal/50 mb-2">Notes</h2>
            <p className="text-charcoal/80 whitespace-pre-wrap leading-relaxed">{activity.notes}</p>
          </div>
        )}
      </main>
    </div>
  );
}
