import { FormEvent, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../lib/api";
import { ActivityType } from "../types";

export function NewActivity() {
  const navigate = useNavigate();
  const [type, setType] = useState<ActivityType>("HIKE");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [distanceKm, setDistanceKm] = useState("");
  const [durationMin, setDurationMin] = useState("");
  const [elevationGainM, setElevationGainM] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await api.post("/activities", {
        type,
        title,
        date,
        distanceKm: parseFloat(distanceKm),
        durationMin: parseInt(durationMin, 10),
        elevationGainM: elevationGainM ? parseFloat(elevationGainM) : undefined,
        notes: notes || undefined,
      });
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save activity");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen pb-16">
      <header className="border-b border-charcoal/10 bg-paper/60">
        <div className="max-w-2xl mx-auto px-6 py-5">
          <Link to="/" className="text-sm text-charcoal/50 hover:text-moss">
            ← Back
          </Link>
          <h1 className="font-display text-2xl text-forest mt-1">Log an activity</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 mt-8">
        <form onSubmit={handleSubmit} className="bg-paper rounded-xl border border-charcoal/10 p-6 space-y-5">
          {error && (
            <div className="text-clay text-sm bg-clay/10 border border-clay/30 rounded-md px-3 py-2">{error}</div>
          )}

          <div className="flex gap-2">
            {(["HIKE", "RUN", "RIDE"] as ActivityType[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${
                  type === t ? "bg-moss text-paper" : "bg-white border border-charcoal/15 text-charcoal/60"
                }`}
              >
                {t.charAt(0) + t.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wide text-charcoal/60 mb-1">Title</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sunrise Ridge Trail"
              className="w-full rounded-md border border-charcoal/20 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wide text-charcoal/60 mb-1">Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-md border border-charcoal/20 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wide text-charcoal/60 mb-1">Duration (min)</label>
              <input
                type="number"
                required
                min="0"
                value={durationMin}
                onChange={(e) => setDurationMin(e.target.value)}
                className="w-full rounded-md border border-charcoal/20 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wide text-charcoal/60 mb-1">Distance (km)</label>
              <input
                type="number"
                step="0.1"
                required
                min="0"
                value={distanceKm}
                onChange={(e) => setDistanceKm(e.target.value)}
                className="w-full rounded-md border border-charcoal/20 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wide text-charcoal/60 mb-1">Elevation gain (m)</label>
              <input
                type="number"
                min="0"
                value={elevationGainM}
                onChange={(e) => setElevationGainM(e.target.value)}
                className="w-full rounded-md border border-charcoal/20 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wide text-charcoal/60 mb-1">Notes</label>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did it go?"
              className="w-full rounded-md border border-charcoal/20 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-clay text-paper rounded-md py-2.5 font-medium hover:bg-clay/90 transition-colors disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save activity"}
          </button>
        </form>
      </main>
    </div>
  );
}
