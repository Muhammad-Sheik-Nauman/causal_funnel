export default function EventTimeline({ events }) {
  return (
    <div className="relative">
      <div className="absolute left-[19px] top-2 bottom-2 w-px bg-surface-border"></div>

      <div className="space-y-1">
        {events.map((event, i) => {
          const isClick = event.eventType === "click";
          const time = new Date(event.timestamp).toLocaleTimeString();
          const date = new Date(event.timestamp).toLocaleDateString();

          return (
            <div
              key={event._id}
              className="animate-slide-up flex items-start gap-4 py-3 px-3 rounded-lg 
                         hover:bg-surface-light/50 transition-colors duration-150 relative"
              style={{ animationDelay: `${i * 40}ms`, opacity: 0 }}
            >
              <div
                className={`relative z-10 mt-0.5 flex-shrink-0 w-[38px] h-[38px] rounded-full 
                           flex items-center justify-center border ${
                             isClick
                               ? "bg-surface border-gray-600"
                               : "bg-surface border-surface-border"
                           }`}
              >
                {isClick ? (
                  <svg
                    className="w-4 h-4 text-gray-300"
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
                ) : (
                  <svg
                    className="w-4 h-4 text-gray-400"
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
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded ${
                      isClick
                        ? "bg-white/10 text-gray-300"
                        : "bg-white/5 text-gray-500"
                    }`}
                  >
                    {event.eventType}
                  </span>
                  <span className="text-xs text-text-muted">
                    {date} at {time}
                  </span>
                </div>

                <p className="text-sm text-gray-400 truncate">
                  {event.pageUrl}
                </p>

                {isClick && event.clickX != null && (
                  <p className="text-xs text-text-muted mt-1">
                    Click position: ({Math.round(event.clickX)},{" "}
                    {Math.round(event.clickY)})
                    {event.viewportWidth && (
                      <span className="ml-2">
                        viewport: {event.viewportWidth}×{event.viewportHeight}
                      </span>
                    )}
                  </p>
                )}
              </div>

              <span className="text-xs text-text-muted font-mono mt-1">
                #{i + 1}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
