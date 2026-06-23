import Link from "next/link";

export default function SessionCard({ session, index }) {
  const sessionIdShort = session._id.substring(0, 8) + "...";
  const firstEvent = new Date(session.firstEvent).toLocaleString();
  const lastEvent = new Date(session.lastEvent).toLocaleString();

  // calculate session duration
  const durationMs =
    new Date(session.lastEvent) - new Date(session.firstEvent);
  const durationSec = Math.floor(durationMs / 1000);
  const durationMin = Math.floor(durationSec / 60);
  const durationStr =
    durationMin > 0 ? `${durationMin}m ${durationSec % 60}s` : `${durationSec}s`;

  return (
    <Link href={`/sessions/${session._id}`}>
      <div
        className="animate-slide-up bg-surface border border-surface-border rounded-lg p-5 
                   hover:border-gray-600 hover:bg-surface-hover transition-all duration-200 
                   cursor-pointer group"
        style={{ animationDelay: `${index * 60}ms`, opacity: 0 }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500/70"></div>
            <span className="text-sm font-mono text-gray-400">
              {sessionIdShort}
            </span>
          </div>
          <span className="text-xs text-text-muted">{durationStr}</span>
        </div>

        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
            <span className="text-sm text-gray-400">
              {session.pageViews}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
              />
            </svg>
            <span className="text-sm text-gray-400">{session.clicks}</span>
          </div>
          <div className="ml-auto">
            <span className="text-xs font-medium bg-white/5 border border-surface-border text-gray-400 px-2 py-0.5 rounded-full">
              {session.totalEvents} events
            </span>
          </div>
        </div>

        <div className="text-xs text-text-muted">
          {firstEvent} — {lastEvent}
        </div>
      </div>
    </Link>
  );
}
