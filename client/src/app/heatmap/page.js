"use client";

import { useState, useEffect } from "react";
import Heatmap from "@/components/Heatmap";
import { getHeatmapData, getTrackedPages } from "@/lib/api";

export default function HeatmapPage() {
  const [pages, setPages] = useState([]);
  const [selectedPage, setSelectedPage] = useState("");
  const [clicks, setClicks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagesLoading, setPagesLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch available pages
  useEffect(() => {
    const fetchPages = async () => {
      try {
        const data = await getTrackedPages();
        setPages(data);
        if (data.length > 0) {
          setSelectedPage(data[0]);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setPagesLoading(false);
      }
    };

    fetchPages();
  }, []);

  // Fetch click data and poll for live updates
  useEffect(() => {
    if (!selectedPage) return;

    let isFirst = true;

    const fetchClicks = async () => {
      if (isFirst) setLoading(true);
      try {
        const data = await getHeatmapData(selectedPage);
        setClicks(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
        isFirst = false;
      }
    };

    fetchClicks();

    // Poll for live updates
    const interval = setInterval(fetchClicks, 3000);
    return () => clearInterval(interval);
  }, [selectedPage]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Click Heatmap</h1>
        <p className="text-text-secondary text-sm">
          Visualize where users click on each tracked page
        </p>
      </div>

      <div className="mb-6">
        <label className="block text-xs text-text-muted mb-2">
          Select a tracked page
        </label>

        {pagesLoading ? (
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 border-2 border-gray-600 border-t-white rounded-full animate-spin"></div>
            <span className="text-text-muted text-sm">Loading pages...</span>
          </div>
        ) : pages.length === 0 ? (
          <p className="text-text-muted text-sm">
            No pages with click data found. Open the demo page and click around
            to generate data.
          </p>
        ) : (
          <select
            value={selectedPage}
            onChange={(e) => setSelectedPage(e.target.value)}
            className="w-full max-w-xl bg-surface border border-surface-border rounded-lg px-4 py-2.5 
                       text-sm text-gray-300 focus:outline-none focus:border-gray-500 
                       transition-colors appearance-none cursor-pointer"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 12px center",
            }}
          >
            {pages.map((page) => (
              <option key={page} value={page} className="bg-[#141414]">
                {page}
              </option>
            ))}
          </select>
        )}
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-400 text-sm mb-6">
          Failed to load data: {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center gap-3 py-20 justify-center">
          <div className="w-4 h-4 border-2 border-gray-600 border-t-white rounded-full animate-spin"></div>
          <span className="text-text-muted text-sm">Loading heatmap...</span>
        </div>
      ) : (
        selectedPage && <Heatmap clicks={clicks} />
      )}
    </div>
  );
}
