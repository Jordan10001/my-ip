"use client";

import React, { useState } from "react";
import { Wifi } from "lucide-react";
import ClientIpCard from "./ClientIpCard";

interface ClientIpSignatureProps {
  ipv4: string;
  ipv6: string;
  isLoading: boolean;
}

export default function ClientIpSignature({ ipv4, ipv6, isLoading }: ClientIpSignatureProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    if (!text || text.includes("Not Detected") || text.includes("Detecting") || text.includes("Unresolved")) return;
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section className="mb-8" id="client-ip-status-section">
      <div className="bg-white border border-neutral-200 p-5 shadow-sm rounded-none">
        <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-4 flex items-center gap-2">
          <Wifi className="w-3.5 h-3.5 text-neutral-950" />
          Client Connection 
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ClientIpCard 
            protocol="IPv4"
            ip={ipv4}
            isLoading={isLoading}
            isCopied={copiedField === "IPv4"}
            onCopy={handleCopy}
          />

          <ClientIpCard 
            protocol="IPv6"
            ip={ipv6}
            isLoading={isLoading}
            isCopied={copiedField === "IPv6"}
            onCopy={handleCopy}
          />
        </div>

        <div className="text-[9px] font-mono text-neutral-400 border-t border-neutral-100 pt-2 bg-white mt-4">
          Provider: Ipify API (Registration-free)
        </div>
      </div>
    </section>
  );
}
