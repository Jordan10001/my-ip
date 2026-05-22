import React from "react";
import { GeoIPResponse } from "../types";

interface GeoDetailsTableProps {
  geoData: GeoIPResponse;
}

export default function GeoDetailsTable({ geoData }: GeoDetailsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left font-mono text-xs border-collapse">
        <thead>
          <tr className="border-b border-neutral-200 bg-neutral-50">
            <th className="py-2.5 px-3 font-semibold text-neutral-500 w-1/3">Property</th>
            <th className="py-2.5 px-3 font-semibold text-neutral-800">Metadata Value</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {Object.entries(geoData).map(([key, value]) => {
            return (
              <tr key={key} className="hover:bg-neutral-50/50 transition-colors">
                <td className="py-2 px-3 text-neutral-500 font-medium">{key}</td>
                <td className="py-2 px-3 text-neutral-900 break-all select-all font-mono">
                  {typeof value === "object" ? JSON.stringify(value) : String(value)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
