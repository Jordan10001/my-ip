"use client";

import React, { useState } from "react";
import { Database, Globe } from "lucide-react";
import { GeoIPResponse, WeatherData } from "../types";
import GeoDetailsTable from "./GeoDetailsTable";
import GeoDetailsActions from "./GeoDetailsActions";

interface GeoDetailsProps {
  geoData: GeoIPResponse | null;
  weatherData: WeatherData | null;
  isGeoLoading: boolean;
  currentQuery: string;
}

export default function GeoDetails({ geoData, weatherData, isGeoLoading, currentQuery }: GeoDetailsProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopyJSON = () => {
    if (!geoData) return;
    const fileData = JSON.stringify({
      exportedAt: new Date().toISOString(),
      geolocation: geoData,
      weather: weatherData
    }, null, 2);
    
    navigator.clipboard.writeText(fileData);
    setCopiedField("JSON");
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleCopyShareLink = () => {
    if (!currentQuery) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}?query=${encodeURIComponent(currentQuery)}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedField("SHARE");
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="border border-neutral-200 bg-white p-5 shadow-sm rounded-none">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3 mb-4">
        <h2 className="text-sm font-bold tracking-tight flex items-center gap-2 text-neutral-950">
          <Database className="w-4 h-4 text-neutral-800" />
          Geolocation Properties
        </h2>
        {geoData && (
          <span className="font-mono text-[9px] bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded uppercase border border-neutral-200">
            Target: {geoData.query}
          </span>
        )}
      </div>

      {isGeoLoading ? (
        <div className="py-24 text-center">
          <Globe className="w-8 h-8 animate-spin mx-auto text-neutral-400 mb-3" />
          <p className="text-xs font-mono text-neutral-500">Retrieving server geolocation data...</p>
        </div>
      ) : geoData ? (
        <div>
          {/* Extracted tabular presentation block */}
          <GeoDetailsTable geoData={geoData} />

          {/* Extracted clipboard export action buttons */}
          <GeoDetailsActions 
            onCopyJSON={handleCopyJSON} 
            onCopyShare={handleCopyShareLink} 
            copiedField={copiedField} 
          />
        </div>
      ) : (
        <div className="py-16 text-center text-neutral-500 font-mono text-xs">
          No geolocation metadata has been resolved.
        </div>
      )}

      <div className="text-[9px] font-mono text-neutral-400 border-t border-neutral-100 pt-2 bg-white mt-4">
        Provider: IP-API.com (Registration-free)
      </div>
    </div>
  );
}
