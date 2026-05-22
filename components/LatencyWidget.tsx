"use client";

import React, { useState } from "react";
import { Zap } from "lucide-react";
import { PingResult } from "../types";
import { testTargetLatency } from "../lib/api";
import PingItem from "./PingItem";

export default function LatencyWidget() {
  const [pingTargets, setPingTargets] = useState<PingResult[]>([
    { host: "https://dns.google/", label: "Google Public DNS Edge (8.8.8.8)", latency: null, status: "pending" },
    { host: "https://1.1.1.1/cdn-cgi/trace", label: "Cloudflare DNS Proxy Edge (1.1.1.1)", latency: null, status: "pending" },
    { host: "https://www.microsoft.com/", label: "Microsoft Public Cloud Edge", latency: null, status: "pending" }
  ]);
  const [isPinging, setIsPinging] = useState<boolean>(false);

  const runPingTest = async () => {
    setIsPinging(true);
    
    // Reset all targets to pending
    const resetTargets = pingTargets.map((t): PingResult => ({ ...t, status: "pending", latency: null }));
    setPingTargets(resetTargets);

    const updatedTargets = [...resetTargets];

    for (let i = 0; i < updatedTargets.length; i++) {
      const target = updatedTargets[i];
      try {
        const latency = await testTargetLatency(target.host);
        
        let status: "Fast" | "Average" | "Slow" = "Fast";
        if (latency > 150) status = "Slow";
        else if (latency > 65) status = "Average";

        updatedTargets[i] = {
          ...target,
          latency,
          status
        };
      } catch (err) {
        updatedTargets[i] = {
          ...target,
          latency: null,
          status: "Error"
        };
      }
      // Update state progressively after each ping
      setPingTargets([...updatedTargets]);
    }
    
    setIsPinging(false);
  };

  return (
    <div className="border border-neutral-200 bg-white p-5 shadow-sm rounded-none flex flex-col justify-between">
      <div>
        <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-3 flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-neutral-900" />
          Network Latency Tool
        </h2>
        <p className="text-[11px] text-neutral-600 leading-normal mb-4 font-sans">
          Measure the direct request transmission speed from your client browser to major public edge servers.
        </p>

        <div className="space-y-3">
          {pingTargets.map((target, idx) => (
            <PingItem key={idx} target={target} idx={idx} />
          ))}
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-neutral-100">
        <button
          onClick={runPingTest}
          disabled={isPinging}
          className="w-full flex items-center justify-center gap-2 bg-neutral-950 hover:bg-neutral-850 text-white disabled:opacity-50 py-2.5 px-4 text-xs font-mono font-medium tracking-wide uppercase transition-colors cursor-pointer"
          id="ping-test-btn"
        >
          {isPinging ? "Pinging Hosts..." : "Run Latency Test"}
        </button>

        <div className="text-[9px] font-mono text-neutral-400 mt-3 pt-2 border-t border-neutral-100">
          Targets: Google Edge DNS, Cloudflare CDN, Microsoft Cloud 
        </div>
      </div>
    </div>
  );
}
