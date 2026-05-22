# Sleek Monochrome IP Diagnostic Dashboard

An advanced, premium, and highly modular Next.js dashboard for real-time public connection audits, geolocation properties tracing, browser environment logging, interactive mapping, and local network diagnostics.

---

## 🗂️ Project Directory Structure

Here is the clean, fully modularized project folder architecture designed to prevent code pile-up:

```text
my-ip/
├── app/
│   ├── api/
│   │   └── geoip/
│   │       └── route.ts         # Secure server-side proxy route to bypass CORS/HTTP Mixed Content
│   ├── favicon.ico
│   ├── globals.css              # Custom font and premium styling tokens
│   ├── layout.tsx               # Root layout config injecting global Leaflet CSS styles
│   └── page.tsx                 # Core Dashboard Orchestrator (State & Event Flow)
├── components/
│   ├── ClientEnvironment.tsx    # Device, browser and client-OS detection dashboard
│   ├── ClientIpCard.tsx         # Reusable card component for connection protocols (IPv4/IPv6)
│   ├── ClientIpSignature.tsx    # Connection status indicator card (composes ClientIpCards)
│   ├── ErrorBanner.tsx          # Display diagnostic lookup failure messages
│   ├── Footer.tsx               # Sleek footer containing self-contained ticks local clock
│   ├── GeoDetails.tsx           # Geolocation properties card (composes GeoDetailsTable & Actions)
│   ├── GeoDetailsActions.tsx    # JSON export & Share-link copy action buttons
│   ├── GeoDetailsTable.tsx      # Table grid rendering IP metadata values
│   ├── Header.tsx               # Top black header navigation with refresh action button
│   ├── LatencyWidget.tsx        # Edge-network diagnostic ping controller
│   ├── MapWidget.tsx            # Leaflet map dynamic loader ensuring safe SSR compatibility
│   ├── NetworkMap.tsx           # OpenStreetMap interactive Leaflet layers rendering
│   ├── PingItem.tsx             # Latency individual server diagnostic visualization
│   ├── QueryMetadataSummary.tsx # Info panel highlighting ISP center approximations
│   ├── RecentLookups.tsx        # LocalStorage query tags history render block
│   ├── SearchBox.tsx            # Form interface managing search lookups
│   └── WeatherWidget.tsx        # Coordinates climate meteorology cards
├── lib/
│   └── api.ts                   # Decoupled network and external query integrations
├── public/
│   └── (Static Assets)
├── types/
│   └── index.ts                 # Centralized TypeScript models and contracts
├── next.config.ts               # Next.js configurations (React Strict Mode disabled)
├── tsconfig.json                # TypeScript environment constraints
└── package.json                 # Project module dependencies list
```

---

## 🔌 API Integrations List

This project completely decouples its UI components from underlying networking systems, routing all interactions through [lib/api.ts](lib/api.ts) and Next.js server route handlers. Here is the full catalog of API contracts:

1. **Client Public IPv4 Discovery**
   * **Endpoint**: `https://api.ipify.org?format=json` (GET)
   * **Network Helper**: `fetchClientIPs()` inside [lib/api.ts](lib/api.ts)
   * **UI Component**: Displays inside the IPv4 protocol card in `ClientIpSignature.tsx`.

2. **Client Public IPv6 Discovery**
   * **Endpoint**: `https://api6.ipify.org?format=json` (GET)
   * **Network Helper**: `fetchClientIPs()` inside [lib/api.ts](lib/api.ts)
   * **UI Component**: Displays inside the IPv6 protocol card in `ClientIpSignature.tsx` (fails silently if client lacks IPv6 support).

3. **Geolocation & Domain DNS Resolution**
   * **Endpoint**: `/api/geoip?query={target}` (GET, proxied to `http://ip-api.com/json/{query}`)
   * **Network Helper**: `fetchGeoIP()` inside [lib/api.ts](lib/api.ts) (routed via Route Handler [app/api/geoip/route.ts](app/api/geoip/route.ts))
   * **UI Component**: Feeds into `GeoDetailsTable.tsx`, `NetworkMap.tsx`, and coordinates lookup for `WeatherWidget.tsx`.

4. **Coordinates Meteorological Climate**
   * **Endpoint**: `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true` (GET)
   * **Network Helper**: `fetchWeather()` inside [lib/api.ts](lib/api.ts)
   * **UI Component**: Visualized inside the climate parameters widget in `WeatherWidget.tsx`.

5. **Multi-Server Edge Pings (Latency)**
   * **Endpoints**: `https://dns.google/`, `https://1.1.1.1/cdn-cgi/trace`, `https://www.microsoft.com/` (GET)
   * **Network Helper**: `testTargetLatency()` inside [lib/api.ts](lib/api.ts)
   * **UI Component**: Executed progressively inside `LatencyWidget.tsx` using `PingItem.tsx`.

---

## 🧠 Architectural Insights & Data Flow

### 1. Client-Side (`lib/api.ts`) vs. Server-Side Proxy (`app/api/geoip/route.ts`)
To make this dashboard fast and secure, network queries are split between client and server execution based on browser security constraints:

* **Why we run Client-Side (`lib/api.ts`)**:
  * **Ipify (IP Detection)**: Must run directly in the user's browser. If executed on the server, we would get the IP of our hosting server (e.g. Vercel/VPS) instead of the user's actual home/office IP connection.
  * **Latency Diagnostics (Pings)**: Measures network speed between the *user's machine* and edge nodes. Running this on the server would only measure the host provider's high-speed datacenter connection.
  * **Weather API (Open-Meteo)**: Supports CORS-free public fetch directly from browser runtimes.
* **Why we run Server-Side Proxy (`/api/geoip`)**:
  * **CORS Block Bypass**: Browsers restrict websites from calling APIs on other domains directly unless the target server explicitly permits it. To bypass this, we query our own Next.js route `/api/geoip`, which fetches the data server-side (where CORS does not apply) and returns it safely to the browser.
  * **HTTPS Mixed Content Bypass**: Commercial production sites run on secure HTTPS. Browsers strictly block unencrypted HTTP endpoints. Since the free tier of IP-API only supports insecure `http://` calls, fetching it directly in the browser throws a runtime error. Our backend server has no such browser restriction, allowing us to safely proxy the unencrypted HTTP requests.

---

### 2. Auto-Detection Mechanism (Initial Load Flow)
When a user opens the dashboard without executing a manual search, the application automatically performs an initial connection audit on mount:

```text
[Website Opened] ──> useEffect() triggers in page.tsx
                          │
                          ▼
            fetchClientIPs() triggers 
     (Queries Ipify to capture user's actual IP)
                          │
                          ▼
             Are URL params present (?query=)?
             ├── YES ──> handleSearch(urlQuery)
             └── NO  ──> handleSearch(userClientIP)
                          │
                          ▼
              Dashboard auto-populates coordinates, 
             local maps, ISP data, and local weather 
                    for the user's own location!
```

---

### 3. User Search Parameter Propagation
When a user types an IP or domain into the `<SearchBox />` and submits the query, the parameter is passed up to the root orchestrator via React Props callbacks:

```text
[User types "8.8.8.8"] ──> Saved in local 'searchInput' state (SearchBox.tsx)
                                      │
                                      ▼
[User hits Enter/Search] ──> handleSearchSubmit() runs (SearchBox.tsx)
                                      │
                                      ▼
                             onSearch("8.8.8.8") callback prop is called
                                      │
                                      ▼
                        Maps to handleSearch("8.8.8.8") in page.tsx
                                      │
                                      ▼
                        setGeoData() propagates response to:
                        ├── MapWidget.tsx (pans map to GPS coordinate)
                        └── GeoDetails.tsx (fills out properties table)
```

---

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run in Development Mode**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) inside your web browser.

3. **Verify Production Compilation**:
   ```bash
   npm run build
   ```
