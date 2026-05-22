"use client";

import React, { useEffect, useState } from "react";
import { fetchClientIPs, fetchGeoIP, fetchWeather } from "../lib/api";
import { GeoIPResponse, WeatherData } from "../types";

// Import modular components
import Header from "../components/Header";
import Footer from "../components/Footer";
import ErrorBanner from "../components/ErrorBanner";
import ClientIpSignature from "../components/ClientIpSignature";
import SearchBox from "../components/SearchBox";
import GeoDetails from "../components/GeoDetails";
import ClientEnvironment from "../components/ClientEnvironment";
import MapWidget from "../components/MapWidget";
import WeatherWidget from "../components/WeatherWidget";
import LatencyWidget from "../components/LatencyWidget";
import QueryMetadataSummary from "../components/QueryMetadataSummary";

export default function Home() {
  // Client IP Auto-Detection States
  const [ipv4, setIpv4] = useState<string>("");
  const [ipv6, setIpv6] = useState<string>("");
  const [isLoadingIPs, setIsLoadingIPs] = useState<boolean>(false);
  
  // Search / Lookup States
  const [externalSearchInput, setExternalSearchInput] = useState<string>("");
  const [currentQuery, setCurrentQuery] = useState<string>("");
  const [geoData, setGeoData] = useState<GeoIPResponse | null>(null);
  const [isGeoLoading, setIsGeoLoading] = useState<boolean>(false);
  const [geoError, setGeoError] = useState<string>("");

  // Weather Widget States
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(false);
  const [weatherError, setWeatherError] = useState<string>("");

  // Fetch client IPs and check permalinks on load
  useEffect(() => {
    const initializeApp = async () => {
      setIsLoadingIPs(true);
      const ips = await fetchClientIPs();
      setIpv4(ips.ipv4);
      setIpv6(ips.ipv6);
      setIsLoadingIPs(false);

      // Check URL parameters for search query
      const params = new URLSearchParams(window.location.search);
      const urlQuery = params.get("query");

      if (urlQuery) {
        const trimmedQuery = urlQuery.trim();
        setExternalSearchInput(trimmedQuery);
        handleSearch(trimmedQuery);
      } else {
        // Fallback to detected IPv4/IPv6 for default loading
        const defaultSearch = ips.ipv4 !== "Not Detected" ? ips.ipv4 : (ips.ipv6.length > 20 ? "" : ips.ipv6);
        handleSearch(defaultSearch);
      }
    };

    initializeApp();
  }, []);

  // Search geolocations and atmospheric weather
  const handleSearch = async (query: string) => {
    setIsGeoLoading(true);
    setGeoError("");
    setWeatherData(null);
    setWeatherError("");

    try {
      const data = await fetchGeoIP(query);
      setGeoData(data);
      setCurrentQuery(data.query || query);

      // If coordinates are resolved, trigger weather fetch
      if (data.lat !== undefined && data.lon !== undefined) {
        fetchWeatherDetails(data.lat, data.lon);
      } else {
        setWeatherError("GPS coordinates unavailable for current target.");
      }
    } catch (err: any) {
      setGeoError(err.message || "Network request failure lookup coordinates.");
      console.error(err);
    } finally {
      setIsGeoLoading(false);
    }
  };

  // Weather query from coordinates
  const fetchWeatherDetails = async (latitude: number, longitude: number) => {
    setIsWeatherLoading(true);
    setWeatherError("");
    try {
      const data = await fetchWeather(latitude, longitude);
      setWeatherData(data);
    } catch (err: any) {
      setWeatherError(err.message || "Failed to parse local atmospheric data.");
    } finally {
      setIsWeatherLoading(false);
    }
  };

  // Reload client connection IPs manually
  const triggerClientIpDetect = async () => {
    setIsLoadingIPs(true);
    const ips = await fetchClientIPs();
    setIpv4(ips.ipv4);
    setIpv6(ips.ipv6);
    setIsLoadingIPs(false);

    // Fallback to detected IPv4/IPv6 for default loading
    const defaultSearch = ips.ipv4 !== "Not Detected" ? ips.ipv4 : (ips.ipv6.length > 20 ? "" : ips.ipv6);
    
    // Sync external search input so the input box shows the newly detected IP
    setExternalSearchInput(defaultSearch);
    
    // Automatically trigger full search reload (coordinates, table, weather, map)
    handleSearch(defaultSearch);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans antialiased selection:bg-neutral-900 selection:text-white" id="main-app-container">
      {/* Top Header Section */}
      <Header isLoadingIPs={isLoadingIPs} onRefresh={triggerClientIpDetect} />

      {/* Main Core Body */}
      <main className="max-w-7xl mx-auto px-6 py-8" id="dashboard-content">
        
        {/* Connection Dual-Stack status component */}
        <ClientIpSignature ipv4={ipv4} ipv6={ipv6} isLoading={isLoadingIPs} />

        {/* Search input component */}
        <SearchBox onSearch={handleSearch} isGeoLoading={isGeoLoading} externalSearchInput={externalSearchInput} />

        {/* Dynamic State Error Feedback */}
        <ErrorBanner message={geoError} />

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="grid-columns">
          
          {/* Left Column (Span 5): Geolocation properties & environment signals */}
          <div className="lg:col-span-5 space-y-8" id="left-diagnostic-column">
            
            <GeoDetails geoData={geoData} weatherData={weatherData} isGeoLoading={isGeoLoading} currentQuery={currentQuery} />

            <QueryMetadataSummary />

            <ClientEnvironment />

          </div>

          {/* Right Column (Span 7): Interactive Map, Weather Widget and Latency Utility */}
          <div className="lg:col-span-7 space-y-8" id="right-utility-column">
            
            {/* Dynamic Map Component */}
            <MapWidget geoData={geoData} />

            {/* Split utility row: Weather atmospheric & latency widget */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <WeatherWidget weatherData={weatherData} isWeatherLoading={isWeatherLoading} weatherError={weatherError} geoData={geoData} />

              <LatencyWidget />

            </div>

          </div>

        </div>

      </main>

      {/* Clean Monochrome Footer */}
      <Footer />
    </div>
  );
}
