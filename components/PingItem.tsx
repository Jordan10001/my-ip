import React from "react";
import { PingResult } from "../types";

interface PingItemProps {
  target: PingResult;
  idx: number;
}

export default function PingItem({ target, idx }: PingItemProps) {
  const isPending = target.status === "pending";
  const isError = target.status === "Error";
  const isFast = target.status === "Fast";
  const isAverage = target.status === "Average";
  const isSlow = target.status === "Slow";

  return (
    <div className="border border-neutral-200 p-2.5 bg-neutral-50/70" id={`ping-host-${idx}`}>
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="text-[10px] font-bold font-mono text-neutral-800 tracking-tight block truncate max-w-[190px]">
          {target.label}
        </span>
        <span className={`text-[10px] font-mono font-bold uppercase ${
          isFast ? "text-neutral-950 font-black" :
          isAverage ? "text-neutral-600 font-medium" :
          isSlow ? "text-neutral-400 font-normal" : "text-neutral-400"
        }`}>
          {isPending ? "----" : target.status}
        </span>
      </div>
      
      {/* Minimalist Monochrome Visual progress indicator bar */}
      <div className="flex items-center gap-2 mt-2">
        <div className="flex-1 bg-neutral-200 h-1.5 overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${
              isFast ? "bg-neutral-950 w-full" :
              isAverage ? "bg-neutral-500 w-2/3" :
              isSlow ? "bg-neutral-300 w-1/3 border-dashed border border-neutral-400" :
              isError ? "bg-neutral-250 w-0" : "w-0"
            }`}
          />
        </div>
        <span className="font-mono text-[10px] min-w-[40px] text-right font-medium text-neutral-800">
          {target.latency !== null ? `${target.latency} ms` : isPending ? "Wait" : "ERR"}
        </span>
      </div>
    </div>
  );
}
