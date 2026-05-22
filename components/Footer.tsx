"use client";

import React, { useEffect, useState } from "react";

export default function Footer() {
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
      let tzName = "";
      try {
        tzName = Intl.DateTimeFormat().resolvedOptions().timeZone;
      } catch (e) {
        tzName = "Local Time";
      }
      setLocalTime(`${timeString} (${tzName})`);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <footer className="mt-20 border-t border-neutral-200 bg-white py-12" id="app-footer-bar">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-neutral-500 text-[11px] font-mono">
        <div>
          Advanced IP Dashboard &amp; Network Diagnostic Utility.
        </div>
        <div className="flex gap-6">
          <span className="text-neutral-400">Next.js App Router Engine</span>
          <span>&bull;</span>
          <span className="text-neutral-400">OpenStreetMap API Integration</span>
          <span>&bull;</span>
          <span>Local Time: {localTime || "Detecting..."}</span>
        </div>
      </div>
    </footer>
  );
}
