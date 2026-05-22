import React from "react";
import { Copy, Check, Globe } from "lucide-react";

interface GeoDetailsActionsProps {
  onCopyJSON: () => void;
  onCopyShare: () => void;
  copiedField: string | null;
}

export default function GeoDetailsActions({ onCopyJSON, onCopyShare, copiedField }: GeoDetailsActionsProps) {
  return (
    <div className="mt-5 pt-4 border-t border-neutral-200 flex flex-col sm:flex-row gap-3">
      <button
        onClick={onCopyJSON}
        className="flex-1 flex items-center justify-center gap-2 border border-neutral-950 bg-neutral-950 hover:bg-neutral-900 py-2.5 px-4 text-xs font-mono font-medium text-white transition-colors cursor-pointer"
        id="export-json-btn"
      >
        {copiedField === "JSON" ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            JSON Copied to Clipboard!
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            Copy Geolocation Metadata (JSON)
          </>
        )}
      </button>
      <button
        onClick={onCopyShare}
        className="flex-1 flex items-center justify-center gap-2 border border-neutral-300 bg-white hover:bg-neutral-50 py-2.5 px-4 text-xs font-mono font-medium text-neutral-800 transition-colors cursor-pointer"
        id="share-link-btn"
      >
        {copiedField === "SHARE" ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            Link Copied to Clipboard!
          </>
        ) : (
          <>
            <Globe className="w-3.5 h-3.5 text-neutral-500" />
            Copy Share Link 
          </>
        )}
      </button>
    </div>
  );
}
