"use client";

import React from "react";
import dynamic from "next/dynamic";
import { GeoIPResponse } from "../types";

// Import Leaflet Map dynamically without Server-Side Rendering (SSR)
const NetworkMap = dynamic(() => import("./NetworkMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] bg-neutral-100 flex items-center justify-center border border-neutral-200" id="map-ssr-holder">
      <div className="text-center font-mono text-xs text-neutral-500">
        Loading Interactive Map...
      </div>
    </div>
  )
});

interface MapWidgetProps {
  geoData: GeoIPResponse | null;
}

export default function MapWidget({ geoData }: MapWidgetProps) {
  return (
    <div className="border border-neutral-200 bg-white p-5 shadow-sm rounded-none">
      <h2 className="text-sm font-bold tracking-tight mb-4 flex items-center gap-2 text-neutral-950">
        Network Nodes Geo-Mapping
      </h2>
      {geoData && geoData.lat !== undefined && geoData.lon !== undefined ? (
        <NetworkMap
          lat={geoData.lat}
          lon={geoData.lon}
          city={geoData.city}
          regionName={geoData.regionName}
          zip={geoData.zip}
          country={geoData.country}
          ip={geoData.query}
        />
      ) : (
        <div className="w-full h-[400px] border border-neutral-200 bg-neutral-50 flex items-center justify-center font-mono text-xs text-neutral-400">
          Awaiting correct query search coordinates to open map interface...
        </div>
      )}

      <div className="text-[9px] font-mono text-neutral-400 border-t border-neutral-100 pt-2 bg-white mt-4">
        Provider: OpenStreetMap API (Registration-free)
      </div>
    </div>
  );
}
