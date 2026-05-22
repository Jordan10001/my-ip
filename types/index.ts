export interface GeoIPResponse {
  status: "success" | "fail";
  message?: string;
  country?: string;
  countryCode?: string;
  region?: string;
  regionName?: string;
  city?: string;
  zip?: string;
  lat?: number;
  lon?: number;
  timezone?: string;
  isp?: string;
  org?: string;
  as?: string;
  query?: string;
}

export interface WeatherData {
  temperature: number;
  windspeed: number;
  winddirection?: number;
  weathercode?: number;
  time?: string;
}

export interface PingResult {
  host: string;
  label: string;
  latency: number | null;
  status: "pending" | "Fast" | "Average" | "Slow" | "Error";
}
