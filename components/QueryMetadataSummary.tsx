import React from "react";

export default function QueryMetadataSummary() {
  return (
    <div className="border border-neutral-200 bg-white p-5 shadow-sm rounded-none">
      <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-neutral-400 mb-2">
        Query Metadata Summary
      </h3>
      <p className="text-xs text-neutral-600 leading-relaxed font-sans">
        This diagnostic dashboard identifies public host specifications, regional internet service provider blocks, and geocoordinates. Note that commercial network geolocations represent ISP routing hubs and general edge centers rather than exact street layouts.
      </p>
    </div>
  );
}
