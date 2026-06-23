import Link from "next/link";

// Main landing dashboard presenting options to view tracked user sessions or the aggregated click heatmap.
export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="animate-fade-in">
        <div className="mb-16">
          <div className="inline-block mb-4 text-xs font-medium text-text-muted border border-surface-border px-3 py-1 rounded-full">
            Analytics Dashboard
          </div>
          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
            Understand how users
            <br />
            interact with your site
          </h1>
          <p className="text-text-secondary max-w-lg text-base leading-relaxed">
            Track page views and clicks in real time. Replay user journeys and
            visualize click patterns with heatmaps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
          <Link href="/sessions">
            <div className="group bg-surface border border-surface-border rounded-lg p-6 hover:border-gray-600 hover:bg-surface-hover transition-all duration-200 cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-md bg-white/5 border border-surface-border flex items-center justify-center group-hover:bg-white/10 transition-colors">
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
                      d="M4 6h16M4 10h16M4 14h16M4 18h16"
                    />
                  </svg>
                </div>
                <h2 className="text-white font-semibold text-sm">Sessions</h2>
              </div>
              <p className="text-text-muted text-sm leading-relaxed">
                Browse all tracked sessions. Click into any session to see the
                full event timeline.
              </p>
            </div>
          </Link>

          <Link href="/heatmap">
            <div className="group bg-surface border border-surface-border rounded-lg p-6 hover:border-gray-600 hover:bg-surface-hover transition-all duration-200 cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-md bg-white/5 border border-surface-border flex items-center justify-center group-hover:bg-white/10 transition-colors">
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
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                </div>
                <h2 className="text-white font-semibold text-sm">Heatmap</h2>
              </div>
              <p className="text-text-muted text-sm leading-relaxed">
                Select a page URL and visualize where users are clicking the
                most.
              </p>
            </div>
          </Link>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-4 text-xs text-text-muted">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500/60"></div>
            <span>
              Tracking script active — events are being collected in real time
            </span>
          </div>
          <span className="hidden sm:inline text-surface-border">|</span>
          <a
            href="/demo.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:underline font-medium flex items-center gap-1"
          >
            Launch Demo Store to generate events &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
