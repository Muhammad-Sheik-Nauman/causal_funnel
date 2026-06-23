"use client";

import { useState, useRef, useEffect } from "react";

export default function Heatmap({ clicks }) {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const updateSize = () => {
      const rect = containerRef.current.getBoundingClientRect();
      setDimensions({ width: rect.width, height: rect.height });
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (!clicks || clicks.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 border border-surface-border rounded-lg bg-surface">
        <p className="text-text-muted text-sm">
          No click data available for this page
        </p>
      </div>
    );
  }

  // Normalize click positions as percentages of the user's viewport width/height.
  // This allows correct alignment on any screen size regardless of layout differences.
  const normalizedClicks = clicks.map((click) => ({
    x: click.viewportWidth ? (click.clickX / click.viewportWidth) * 100 : 0,
    y: click.viewportHeight ? (click.clickY / click.viewportHeight) * 100 : 0,
    id: click._id,
  }));

  // Density calculation: uses Euclidean distance to group nearby clicks.
  // Returns a value between 0 and 1 representing click cluster density.
  const getDensity = (click, allClicks) => {
    const threshold = 5; // Distance threshold in percentage points
    let count = 0;
    allClicks.forEach((other) => {
      const dist = Math.sqrt(
        Math.pow(click.x - other.x, 2) + Math.pow(click.y - other.y, 2)
      );
      if (dist < threshold) count++;
    });
    return Math.min(count / 3, 1); // Normalize density score to a 0-1 scale
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-4 mb-3">
        <span className="text-xs text-text-muted">Click density:</span>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-white/20"></div>
          <span className="text-xs text-text-muted">Low</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-white/50"></div>
          <span className="text-xs text-text-muted">Medium</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-white/90"></div>
          <span className="text-xs text-text-muted">High</span>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative w-full border border-surface-border rounded-lg bg-surface overflow-hidden"
        style={{ aspectRatio: "16/9" }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "10% 10%",
          }}
        ></div>

        {normalizedClicks.map((click, i) => {
          const density = getDensity(click, normalizedClicks);
          const size = 12 + density * 20;
          const opacity = 0.25 + density * 0.65;

          return (
            <div
              key={click.id || i}
              className="absolute rounded-full animate-fade-in"
              style={{
                left: `${click.x}%`,
                top: `${click.y}%`,
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: `rgba(255, 255, 255, ${opacity})`,
                transform: "translate(-50%, -50%)",
                boxShadow: `0 0 ${8 + density * 16}px rgba(255, 255, 255, ${
                  opacity * 0.5
                })`,
                animationDelay: `${i * 15}ms`,
              }}
              title={`(${click.x.toFixed(1)}%, ${click.y.toFixed(1)}%)`}
            ></div>
          );
        })}

        <div className="absolute bottom-3 right-3 text-xs text-text-muted bg-black/60 px-2 py-1 rounded">
          {clicks.length} clicks
        </div>
      </div>
    </div>
  );
}
