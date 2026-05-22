import React from "react";
import { History, Trash2 } from "lucide-react";

interface RecentLookupsProps {
  recentLookups: string[];
  onItemClick: (item: string) => void;
  onClearHistory: () => void;
}

export default function RecentLookups({ recentLookups, onItemClick, onClearHistory }: RecentLookupsProps) {
  if (recentLookups.length === 0) return null;

  return (
    <div className="mt-4 border-t border-neutral-200 pt-3.5" id="recent-lookups-history">
      <div className="flex items-center justify-between gap-4 mb-2">
        <div className="flex items-center gap-1.5 text-neutral-500 font-mono text-[10px] uppercase tracking-wider font-semibold">
          <History className="w-3.5 h-3.5 text-neutral-400" />
          Recent Lookups
        </div>
        <button
          type="button"
          onClick={onClearHistory}
          className="flex items-center gap-1 text-[10px] font-mono text-neutral-400 hover:text-neutral-950 transition-colors uppercase tracking-wider cursor-pointer"
          title="Clear All History"
        >
          <Trash2 className="w-3 h-3" />
          Clear History
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {recentLookups.map((item, index) => (
          <button
            key={`${item}-${index}`}
            type="button"
            onClick={() => onItemClick(item)}
            className="px-2 py-1 border border-neutral-200 bg-neutral-50 hover:bg-neutral-950 hover:text-white hover:border-neutral-950 text-[10px] font-mono transition-all duration-150 inline-flex items-center gap-1 text-neutral-700 cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400"></span>
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
