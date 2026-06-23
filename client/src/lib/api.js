const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://causal-funnel.onrender.com/api";

export async function getSessions() {
  const res = await fetch(`${API_BASE}/sessions`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch sessions");
  return res.json();
}

export async function getSessionEvents(sessionId) {
  const res = await fetch(`${API_BASE}/sessions/${sessionId}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch session events");
  return res.json();
}

export async function getHeatmapData(pageUrl) {
  const res = await fetch(
    `${API_BASE}/heatmap?url=${encodeURIComponent(pageUrl)}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Failed to fetch heatmap data");
  return res.json();
}

export async function getTrackedPages() {
  const res = await fetch(`${API_BASE}/heatmap/pages`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch tracked pages");
  return res.json();
}
