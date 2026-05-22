"use client";

import React from "react";
import { CloudSun, RefreshCw } from "lucide-react";
import { GeoIPResponse, WeatherData } from "../types";

interface WeatherWidgetProps {
  weatherData: WeatherData | null;
  isWeatherLoading: boolean;
  weatherError: string;
  geoData: GeoIPResponse | null;
}

export default function WeatherWidget({ weatherData, isWeatherLoading, weatherError, geoData }: WeatherWidgetProps) {
  return (
    <div className="border border-neutral-200 bg-white p-5 shadow-sm rounded-none flex flex-col justify-between">
      <div>
        <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-3 flex items-center gap-2">
          <CloudSun className="w-3.5 h-3.5 text-neutral-900" />
           Climate
        </h2>

        {isWeatherLoading ? (
          <div className="py-12 text-center">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto text-neutral-400 mb-2" />
            <p className="text-[10px] font-mono text-neutral-500 animate-pulse">Syncing meteorology sensors...</p>
          </div>
        ) : weatherError ? (
          <div className="py-6 font-mono text-[11px] text-neutral-500">
            Unavailable: {weatherError}
          </div>
        ) : weatherData ? (
          <div className="py-4 space-y-4">
            {/* Weather Location Metadata */}
            {geoData && (
              <div className="bg-neutral-50 border border-neutral-200 p-2.5 rounded-none" id="weather-location-badge">
                <span className="text-neutral-400 uppercase tracking-widest text-[9px] block mb-0.5">Location</span>
                <span className="font-bold font-mono text-xs text-neutral-900">
                  {geoData.city}, {geoData.regionName || geoData.region || "N/A"}, {geoData.country}
                </span>
              </div>
            )}

            {/* Big Bold Temperature Style */}
            <div>
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest block leading-none mb-1">Temperature</span>
              <div className="text-5xl font-black tracking-tighter text-neutral-950 font-mono">
                {weatherData.temperature}°C
              </div>
            </div>
            
            <div className="border-t border-neutral-100 pt-3 grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-neutral-400 block text-[10px] uppercase">Windspeed</span>
                <span className="font-bold text-neutral-900">{weatherData.windspeed} km/h</span>
              </div>
              <div>
                <span className="text-neutral-400 block text-[10px] uppercase">Direction</span>
                <span className="text-neutral-900 font-bold">{weatherData.winddirection ?? "---"}°</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-12 text-center text-xs font-mono text-neutral-400">
            Query an IP or domain to extract local climate indicators.
          </div>
        )}
      </div>
      
      <div className="text-[9px] font-mono text-neutral-400 border-t border-neutral-100 pt-2 bg-white mt-4">
        Provider: Open-Meteo API (Registration-free)
      </div>
    </div>
  );
}
