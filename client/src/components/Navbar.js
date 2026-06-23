"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkStyle = (path) => {
    const isActive = pathname === path || pathname.startsWith(path + "/");
    return `text-sm font-medium transition-colors duration-200 ${
      isActive ? "text-white" : "text-gray-500 hover:text-gray-300"
    }`;
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-surface-border bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center">
            <span className="text-black text-xs font-bold">CF</span>
          </div>
          <span className="text-white font-semibold text-sm tracking-tight group-hover:opacity-80 transition-opacity">
            CausalFunnel
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <Link href="/sessions" className={linkStyle("/sessions")}>
            Sessions
          </Link>
          <Link href="/heatmap" className={linkStyle("/heatmap")}>
            Heatmap
          </Link>
          <a
            href="/demo.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium bg-white text-black px-3 py-1.5 rounded hover:bg-gray-200 transition-colors"
          >
            Open Demo Store
          </a>
        </div>
      </div>
    </nav>
  );
}
