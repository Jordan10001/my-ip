import React from "react";
import { Copy, Check } from "lucide-react";

interface ClientIpCardProps {
  protocol: "IPv4" | "IPv6";
  ip: string;
  isLoading: boolean;
  isCopied: boolean;
  onCopy: (text: string, label: string) => void;
}

export default function ClientIpCard({ protocol, ip, isLoading, isCopied, onCopy }: ClientIpCardProps) {
  const isAvailable = ip && ip !== "Not Detected" && !isLoading;
  const isIpv6Fallback = protocol === "IPv6" && !ip.includes(":");

  return (
    <div 
      className="border border-neutral-200 p-4 bg-neutral-50 flex items-center justify-between" 
      id={`${protocol.toLowerCase()}-card`}
    >
      <div>
        <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 leading-none mb-1">
          {protocol} Protocol
        </p>
        <p className="font-mono text-base font-bold text-neutral-950 tracking-tight break-all">
          {isLoading ? "Detecting connection..." : ip || "Unresolved"}
        </p>
      </div>
      {isAvailable && !isIpv6Fallback && (
        <button
          onClick={() => onCopy(ip, protocol)}
          className="p-2 border border-neutral-300 bg-white hover:bg-neutral-100 transition-colors rounded cursor-pointer"
          title={`Copy ${protocol} Address`}
        >
          {isCopied ? (
            <Check className="w-3.5 h-3.5 text-neutral-950" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-neutral-600" />
          )}
        </button>
      )}
    </div>
  );
}
