"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import EventTimeline from "@/components/EventTimeline";
import { getSessionEvents } from "@/lib/api";

export default function SessionDetailPage() {
  const params = useParams();
  const sessionId = params.id;

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getSessionEvents(sessionId);
        setEvents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (sessionId) fetchEvents();

    // poll for live updates
    const interval = setInterval(() => {
      if (sessionId) fetchEvents();
    }, 3000);
    return () => clearInterval(interval);
  }, [sessionId]);

  // compute some stats
  const pageViews = events.filter((e) => e.eventType === "page_view").length;
  const clicks = events.filter((e) => e.eventType === "click").length;
  const uniquePages = [...new Set(events.map((e) => e.pageUrl))].length;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="flex items-center gap-2 text-sm mb-6">
        <Link
          href="/sessions"
          className="text-text-muted hover:text-gray-300 transition-colors"
        >
          Sessions
        </Link>
        <span className="text-text-muted">/</span>
        <span className="text-gray-400 font-mono text-xs">
          {sessionId ? sessionId.substring(0, 12) + "..." : ""}
        </span>
      </div>

      <div className="mb-8">
        <h1 className="text-xl font-bold text-white mb-1">Session Detail</h1>
        <p className="text-text-muted text-xs font-mono">{sessionId}</p>
      </div>

      {loading && (
        <div className="flex items-center gap-3 py-20 justify-center">
          <div className="w-4 h-4 border-2 border-gray-600 border-t-white rounded-full animate-spin"></div>
          <span className="text-text-muted text-sm">Loading events...</span>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-400 text-sm">
          Failed to load events: {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="bg-surface border border-surface-border rounded-lg p-4">
              <p className="text-xs text-text-muted mb-1">Page Views</p>
              <p className="text-xl font-semibold text-white">{pageViews}</p>
            </div>
            <div className="bg-surface border border-surface-border rounded-lg p-4">
              <p className="text-xs text-text-muted mb-1">Clicks</p>
              <p className="text-xl font-semibold text-white">{clicks}</p>
            </div>
            <div className="bg-surface border border-surface-border rounded-lg p-4">
              <p className="text-xs text-text-muted mb-1">Pages Visited</p>
              <p className="text-xl font-semibold text-white">{uniquePages}</p>
            </div>
          </div>

          <div className="mb-4">
            <h2 className="text-sm font-medium text-gray-400 mb-4">
              User Journey ({events.length} events)
            </h2>
          </div>

          <div className="bg-surface border border-surface-border rounded-lg p-4">
            <EventTimeline events={events} />
          </div>
        </>
      )}
    </div>
  );
}
