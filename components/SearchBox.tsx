"use client";

import React, { useEffect, useState } from "react";
import { Search, Info } from "lucide-react";
import RecentLookups from "./RecentLookups";

interface SearchBoxProps {
  onSearch: (query: string) => void;
  isGeoLoading: boolean;
  externalSearchInput?: string; // Optional prop to sync searchInput from outside (like permalinks)
}

export default function SearchBox({ onSearch, isGeoLoading, externalSearchInput = "" }: SearchBoxProps) {
  const [searchInput, setSearchInput] = useState<string>("");
  const [recentLookups, setRecentLookups] = useState<string[]>([]);

  // Load history from localStorage
  useEffect(() => {
    try {
      const history = localStorage.getItem("recent_lookups");
      if (history) {
        setRecentLookups(JSON.parse(history));
      }
    } catch (e) {
      console.error("Failed to load search history:", e);
    }
  }, []);

  // Update internal input when external source changes (e.g. initial URL parameter load)
  useEffect(() => {
    if (externalSearchInput) {
      setSearchInput(externalSearchInput);
    }
  }, [externalSearchInput]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInput.trim();
    onSearch(query);
    saveLookupToHistory(query);
  };

  const saveLookupToHistory = (query: string) => {
    if (query === "") return;
    setRecentLookups((prev) => {
      const filtered = prev.filter((item) => item !== query);
      const next = [query, ...filtered].slice(0, 10);
      try {
        localStorage.setItem("recent_lookups", JSON.stringify(next));
      } catch (e) {
        console.error("Failed to save search history:", e);
      }
      return next;
    });
  };

  const handleRecentClick = (item: string) => {
    setSearchInput(item);
    onSearch(item);
    saveLookupToHistory(item);
  };

  const handleClearHistory = () => {
    setRecentLookups([]);
    try {
      localStorage.removeItem("recent_lookups");
    } catch (e) {
      console.error("Failed to clear search history:", e);
    }
  };

  return (
    <section className="mb-8" id="search-bar-section">
      <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-grow">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Lookup Other IPv4, IPv6 address, or domain name (e.g. google.com, 8.8.8.8)..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-neutral-300 text-sm font-mono text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors rounded-none placeholder:text-neutral-400"
          />
        </div>
        <button
          type="submit"
          disabled={isGeoLoading}
          className="px-6 py-3 bg-neutral-950 text-white hover:bg-neutral-800 text-xs font-mono font-medium tracking-widest uppercase transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          {isGeoLoading ? "Analyzing..." : "Search IP"}
        </button>
      </form>
      
      <div className="mt-2 text-[11px] font-mono text-neutral-500 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1.5">
          <Info className="w-3 h-3 text-neutral-400" />
          <span>Leave column empty and press Search to reload your current location coordinates.</span>
        </div>
      </div>

      {/* Extracted Recent Lookups History bar */}
      <RecentLookups 
        recentLookups={recentLookups} 
        onItemClick={handleRecentClick} 
        onClearHistory={handleClearHistory} 
      />
    </section>
  );
}
