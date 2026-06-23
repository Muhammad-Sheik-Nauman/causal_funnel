"use client";

import { useState, useEffect } from "react";
import SessionCard from "@/components/SessionCard";
import { getSessions } from "@/lib/api";

export default function SessionsPage() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const data = await getSessions();
        setSessions(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();

    // poll for live updates
    const interval = setInterval(fetchSessions, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Sessions</h1>
        <p className="text-text-secondary text-sm">
          All tracked user sessions sorted by most recent activity
        </p>
      </div>

      {loading && (
        <div className="flex items-center gap-3 py-20 justify-center">
          <div className="w-4 h-4 border-2 border-gray-600 border-t-white rounded-full animate-spin"></div>
          <span className="text-text-muted text-sm">Loading sessions...</span>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-400 text-sm">
          Failed to load sessions: {error}
        </div>
      )}

      {!loading && !error && sessions.length === 0 && (
        <div className="text-center py-20">
          <p className="text-text-muted text-sm mb-2">No sessions found</p>
          <p className="text-text-muted text-xs">
            Open the demo page and interact with it to generate events
          </p>
        </div>
      )}

      {!loading && !error && sessions.length > 0 && (
        <>
          <div className="text-xs text-text-muted mb-4">
            {sessions.length} session{sessions.length !== 1 ? "s" : ""}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {sessions.map((session, i) => (
              <SessionCard key={session._id} session={session} index={i} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
