"use client";

import React from "react";
import { RefreshCw } from "lucide-react";

interface HeaderProps {
  isLoadingIPs: boolean;
  onRefresh: () => void;
}

export default function Header({ isLoadingIPs, onRefresh }: HeaderProps) {
  return (
    <header className="border-b border-neutral-200 bg-white" id="app-header">
      <div className="max-w-7xl mx-auto px-6 py-6 md:py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-1">
            Network Intelligence & Diagnostics
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-950 font-sans" id="app-title">
            Advanced IP Dashboard &amp; Network Utility
          </h1>
        </div>
        <div className="flex gap-3">
          <button
            id="refresh-ips"
            onClick={onRefresh}
            disabled={isLoadingIPs}
            className="flex items-center gap-2 px-3.5 py-2 border border-neutral-300 bg-white text-xs font-mono font-medium hover:bg-neutral-100 disabled:opacity-50 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingIPs ? "animate-spin" : ""}`} />
            Re-Detect Client IP
          </button>
        </div>
      </div>
    </header>
  );
}
