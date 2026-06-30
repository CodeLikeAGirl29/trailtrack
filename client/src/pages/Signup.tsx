import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { ElevationLine } from "../components/ElevationLine";

export function Signup() {
  const { signup, loading } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await signup(email, password, name);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign up failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl text-forest">TrailTrack</h1>
          <ElevationLine className="w-32 h-6 mx-auto mt-2" />
          <p className="text-charcoal/60 mt-2 text-sm">Start your trail journal</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-paper rounded-xl p-6 border border-charcoal/10 space-y-4">
          {error && (
            <div className="text-clay text-sm bg-clay/10 border border-clay/30 rounded-md px-3 py-2">{error}</div>
          )}
          <div>
            <label className="block text-xs uppercase tracking-wide text-charcoal/60 mb-1">Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-charcoal/20 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wide text-charcoal/60 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-charcoal/20 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wide text-charcoal/60 mb-1">Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-charcoal/20 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
            />
            <p className="text-xs text-charcoal/40 mt-1">At least 8 characters</p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-moss text-paper rounded-md py-2 font-medium hover:bg-forest transition-colors disabled:opacity-50"
          >
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="text-center text-sm text-charcoal/60 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-clay hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
