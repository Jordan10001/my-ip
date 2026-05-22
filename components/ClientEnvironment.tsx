"use client";

import React, { useEffect, useState } from "react";
import { Laptop } from "lucide-react";
import { UAParser } from "ua-parser-js";

interface UaDetails {
  browserName: string;
  browserVersion: string;
  osName: string;
  osVersion: string;
  deviceType: string;
  userAgent: string;
}

export default function ClientEnvironment() {
  const [uaDetails, setUaDetails] = useState<UaDetails | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const parser = new UAParser(navigator.userAgent);
        const result = parser.getResult();
        
        const detectedOS = result.os.name || "Unknown OS";
        const detectedOSVersion = result.os.version || "Unknown";

        const initialUa: UaDetails = {
          browserName: result.browser.name || "Unknown Browser",
          browserVersion: result.browser.version || "Unknown",
          osName: detectedOS,
          osVersion: detectedOSVersion,
          deviceType: result.device.type || "Desktop / Laptop",
          userAgent: navigator.userAgent
        };

        const navAny = navigator as any;
        if (detectedOS === "Windows" && navAny.userAgentData?.getHighEntropyValues) {
          navAny.userAgentData.getHighEntropyValues(["platformVersion"])
            .then((entropy: any) => {
              let osVer = detectedOSVersion;
              if (entropy.platform === "Windows" && entropy.platformVersion) {
                const majorVersion = parseInt(entropy.platformVersion.split(".")[0], 10);
                if (majorVersion >= 13) {
                  osVer = "11";
                }
              }
              setUaDetails({
                ...initialUa,
                osVersion: osVer
              });
            })
            .catch((err: any) => {
              console.warn("User-Agent high entropy retrieval skipped:", err);
              setUaDetails(initialUa);
            });
        } else {
          setUaDetails(initialUa);
        }
      } catch (e) {
        console.error("User-Agent parse failed:", e);
      }
    }
  }, []);

  return (
    <div className="border border-neutral-200 bg-white p-5 shadow-sm rounded-none" id="client-user-agent-signals">
      <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-neutral-500 mb-3.5 flex items-center gap-2">
        <Laptop className="w-3.5 h-3.5 text-neutral-950" />
        Client Environment 
      </h3>
      
      {uaDetails ? (
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="border border-neutral-200 p-4 bg-neutral-50/70">
              <span className="text-neutral-400 block text-[9px] font-mono uppercase tracking-wider mb-1">Browser Engine</span>
              <span className="font-bold text-neutral-950 font-mono text-xs block truncate leading-tight" title={uaDetails.browserName}>
                {uaDetails.browserName}
              </span>
              <span className="text-[10px] text-neutral-500 font-mono block mt-0.5 truncate">
                Version: {uaDetails.browserVersion}
              </span>
            </div>
          </div>

          <div className="border border-neutral-200 p-3 bg-neutral-50/70 grid grid-cols-3 gap-2">
            <div className="col-span-1">
              <span className="text-neutral-400 block text-[9px] font-mono uppercase tracking-wider mb-0.5">Device Type</span>
              <span className="font-bold text-neutral-900 font-mono text-[11px] uppercase block truncate">{uaDetails.deviceType || "Desktop"}</span>
            </div>
            <div className="col-span-2">
              <span className="text-neutral-400 block text-[9px] font-mono uppercase tracking-wider mb-0.5">Browser Client</span>
              <span className="font-medium text-neutral-900 font-mono text-[11px] block truncate">{uaDetails.browserName}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-6 text-center text-xs font-mono text-neutral-400">
          Retrieving client browser headers...
        </div>
      )}
    </div>
  );
}
