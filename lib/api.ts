import { GeoIPResponse, WeatherData } from "../types";

// Helper to fetch IPv4 and IPv6 public addresses safely
export async function fetchClientIPs(): Promise<{ ipv4: string; ipv6: string }> {
  let v4Detected = "Not Detected";
  let v6Detected = "Not Detected / Not Supported";

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    
    const res4 = await fetch("https://api.ipify.org?format=json", { signal: controller.signal });
    clearTimeout(timeoutId);
    if (res4.ok) {
      const data4 = await res4.json();
      v4Detected = data4.ip;
    }
  } catch (err) {
    // Quietly fail as IPv4 may be unavailable or blocked
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const res6 = await fetch("https://api6.ipify.org?format=json", { signal: controller.signal });
    clearTimeout(timeoutId);
    if (res6.ok) {
      const data6 = await res6.json();
      if (data6.ip && data6.ip.includes(":")) {
        v6Detected = data6.ip;
      }
    }
  } catch (err) {
    // Quietly fail as IPv6 is often unsupported or blocked on IPv4-only networks (this is expected)
  }

  return { ipv4: v4Detected, ipv6: v6Detected };
}

// Fetch GeoIP details through our API route handler proxy
export async function fetchGeoIP(query: string): Promise<GeoIPResponse> {
  const endpoint = `/api/geoip?query=${encodeURIComponent(query.trim())}`;
  const response = await fetch(endpoint);
  
  if (!response.ok) {
    throw new Error(`Server returned error status code: ${response.status}`);
  }
  
  const data: GeoIPResponse = await response.json();
  
  if (data.status === "fail") {
    throw new Error(data.message || "Query resulted in failure response from geolocator");
  }
  
  return data;
}

// Fetch weather data for GPS coordinates
export async function fetchWeather(latitude: number, longitude: number): Promise<WeatherData> {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
  const response = await fetch(weatherUrl);
  if (!response.ok) {
    throw new Error(`Weather check failed with status: ${response.status}`);
  }
  const data = await response.json();
  if (data.current_weather) {
    return data.current_weather;
  } else {
    throw new Error("Invalid response format on current_weather parameter.");
  }
}

// Latency test for a target URL
export async function testTargetLatency(host: string): Promise<number> {
  const start = performance.now();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3500);

  try {
    await fetch(`${host}?cacheburst=${Date.now()}`, {
      mode: "no-cors",
      cache: "no-store",
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return Math.round(performance.now() - start);
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}
