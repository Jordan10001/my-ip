"use client";

import { useEffect, useState } from "react";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { Compass } from "lucide-react";

// Register custom monochrome animated marker to prevent broken image assets in bundled environments
const createMonochromeMarker = () => {
  if (typeof window === "undefined") return null;
  return L.divIcon({
    html: `
      <div class="relative flex items-center justify-center">
        <div class="absolute w-8 h-8 bg-black rounded-full opacity-25 animate-ping"></div>
        <div class="relative w-6 h-6 bg-black border-2 border-white rounded-full flex items-center justify-center shadow-md">
          <div class="w-2 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    `,
    className: "custom-monochrome-marker",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -12],
  });
};

interface NetworkMapProps {
  lat: number;
  lon: number;
  city?: string;
  regionName?: string;
  zip?: string;
  country?: string;
  ip?: string;
}

// Sub-component to dynamically fly/pan the map container when coordinates update
function RecenterMap({ lat, lon }: { lat: number; lon: number }) {
  const map = useMap();
  useEffect(() => {
    if (lat && lon && map) {
      map.setView([lat, lon], 11, {
        animate: true,
        duration: 1.2,
      });
    }
  }, [lat, lon, map]);
  return null;
}

export default function NetworkMap({ lat, lon, city, regionName, zip, country, ip }: NetworkMapProps) {
  const [hasWindow, setHasWindow] = useState(false);
  const [markerIcon, setMarkerIcon] = useState<L.DivIcon | null>(null);

  // Safeguard for Next.js SSR / Static build consistency
  useEffect(() => {
    if (typeof window !== "undefined") {
      setHasWindow(true);
      const icon = createMonochromeMarker();
      if (icon) setMarkerIcon(icon);
    }
  }, []);

  if (!hasWindow) {
    return (
      <div className="w-full h-[400px] bg-neutral-100 flex items-center justify-center border border-neutral-200" id="map-ssr-holder">
        <div className="text-center">
          <Compass className="w-8 h-8 animate-spin mx-auto text-neutral-400 mb-2" />
          <p className="text-sm text-neutral-500 font-mono">Initializing Interactive Map Environment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[400px] border border-neutral-300 overflow-hidden shadow-sm" id="network-map-wrapper">
      {/* Visual map monochrome filter overlay applied natively over stylesheet for modern aesthetics */}
      <style>{`
        .monochrome-leaflet-container .leaflet-tile-container {
          filter: grayscale(100%) brightness(96%) contrast(104%) invert(1%) !important;
        }
      `}</style>

      <MapContainer
        center={[lat, lon]}
        zoom={11}
        scrollWheelZoom={true}
        className="w-full h-full monochrome-leaflet-container"
        id="network-leaflet-map-element"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {markerIcon && (
          <Marker position={[lat, lon]} icon={markerIcon}>
            <Popup>
              <div className="p-1 font-sans text-neutral-900 leading-normal" id="marker-popup-card">
                <p className="font-semibold text-xs text-neutral-600 uppercase tracking-widest leading-none mb-1.5">Target Geolocation Details</p>
                <p className="font-bold text-sm tracking-tight m-0 text-neutral-950 mb-2 leading-snug">
                  {city || "N/A"}{regionName ? `, ${regionName}` : ""}{zip ? ` (${zip})` : ""}{country ? `, ${country}` : ""}
                </p>
                <div className="font-mono text-[10px] text-neutral-500 space-y-0.5 leading-none pt-1.5 border-t border-neutral-100">
                  <div>IP Address: {ip}</div>
                  <div>Latitude: {lat.toFixed(5)}</div>
                  <div>Longitude: {lon.toFixed(5)}</div>
                </div>
              </div>
            </Popup>
          </Marker>
        )}

        <RecenterMap lat={lat} lon={lon} />
      </MapContainer>
      
      {/* Floating coordinates indicator */}
      <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur border border-neutral-300 px-3 py-1.5 z-[1000] shadow-sm font-mono text-[10px] text-neutral-800 pointer-events-none rounded">
        GPS: {lat.toFixed(5)}, {lon.toFixed(5)}
      </div>
    </div>
  );
}
