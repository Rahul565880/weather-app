import React, { useMemo, useState } from "react";
import { fetchWeather } from "./weatherstack";
import { Endpoint, WeatherMode, WeatherResponse } from "./types";

const ENDPOINTS: Endpoint[] = [
  { id: "current", label: "Current" },
  { id: "forecast", label: "Forecast" },
  { id: "historical", label: "Historical" },
  { id: "marine", label: "Marine" },
  { id: "location", label: "Location" }
];

const MODES: WeatherMode[] = [
  { id: "all", label: "All" },
  { id: "cool", label: "Cool (< 20°C)" },
  { id: "warm", label: "Warm (20–30°C)" },
  { id: "hot", label: "Hot (> 30°C)" }
];

export const App: React.FC = () => {
  const [endpoint, setEndpoint] = useState<Endpoint["id"]>("current");
  const [query, setQuery] = useState("London");
  const [date, setDate] = useState<string>("");
  const [mode, setMode] = useState<WeatherMode["id"]>("all");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<WeatherResponse | null>(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetchWeather({ endpoint, query, date });
      setData(response);
    } catch (err: any) {
      setError(err?.message ?? "Unexpected error");
      setData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredData = useMemo(() => {
    if (!data) return null;
    if (!("current" in data) || mode === "all") {
      return data;
    }
    const current = data.current;
    const temp = typeof current.temperature === "number" ? current.temperature : null;
    if (temp == null) return data;
    if (mode === "cool" && temp >= 20) return null;
    if (mode === "warm" && (temp < 20 || temp > 30)) return null;
    if (mode === "hot" && temp <= 30) return null;
    return data;
  }, [data, mode]);

  return (
    <div className="app-shell">
      <div className="app-backdrop" />
      <header className="shell-header">
        <div className="brand">
          <div className="brand-mark">CW</div>
          <div>
            <div className="brand-name">Cirrus Weather</div>
            <div className="brand-subtitle">Operational weather intelligence</div>
          </div>
        </div>
        <div className="shell-right">
          <div className="plan-pill">Pro Workspace</div>
          <div className="user-chip">
            <span className="user-avatar">R</span>
            <span className="user-meta">
              <span className="user-name">Rahul Analytics</span>
              <span className="user-role">Owner</span>
            </span>
          </div>
        </div>
      </header>

      <main className="shell-main">
        <aside className="sidebar">
          <div className="sidebar-group">
            <div className="sidebar-label">Data suite</div>
            {ENDPOINTS.map((ep) => (
              <button
                key={ep.id}
                className={["sidebar-item", endpoint === ep.id && "sidebar-item--active"]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => setEndpoint(ep.id)}
              >
                <span>{ep.label}</span>
              </button>
            ))}
          </div>

          <div className="sidebar-group">
            <div className="sidebar-label">Temperature band</div>
            <div className="mode-pills">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  className={["mode-pill", mode === m.id && "mode-pill--active"]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => setMode(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-footer">
            <div className="metric-card">
              <div className="metric-label">Requests this session</div>
              <div className="metric-value">{data ? 1 : 0}</div>
              <div className="metric-footnote">Soft throttled for demo safety</div>
            </div>
          </div>
        </aside>

        <section className="workspace">
          <div className="workspace-top">
            <div className="search-panel glass">
              <div className="search-row">
                <div className="field">
                  <label>Location</label>
                  <input
                    type="text"
                    placeholder={endpoint === "marine" ? "e.g. 37.78,-122.42" : "City, region or coordinates"}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                {(endpoint === "historical" || endpoint === "forecast") && (
                  <div className="field">
                    <label>{endpoint === "historical" ? "Reference date" : "Start date"}</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                )}
                <div className="field">
                  <label>&nbsp;</label>
                  <button className="primary-btn" onClick={handleSearch} disabled={isLoading}>
                    {isLoading ? "Fetching…" : "Run query"}
                  </button>
                </div>
              </div>

              <div className="hint-row">
                <span className="hint-label">Endpoint</span>
                <span className="hint-value">
                  {endpoint === "current" && "Live conditions for a single location."}
                  {endpoint === "forecast" && "Forward-looking multi-day forecast window."}
                  {endpoint === "historical" && "Backfill analytics with historical weather."}
                  {endpoint === "marine" && "Sea state, waves and marine conditions."}
                  {endpoint === "location" && "Enriched location metadata and lookup."}
                </span>
              </div>
            </div>
          </div>

          <div className="workspace-grid">
            <div className="panel glass">
              <div className="panel-header">
                <div>
                  <div className="panel-title">Overview</div>
                  <div className="panel-subtitle">
                    {filteredData
                      ? "Filtered output for your current query."
                      : "Run a query to see structured output here."}
                  </div>
                </div>
              </div>

              <div className="panel-body">
                {error && <div className="alert alert--error">{error}</div>}
                {!error && !filteredData && (
                  <div className="empty-state">
                    <div className="empty-title">No data yet</div>
                    <div className="empty-text">
                      Choose an endpoint, define a location, and run your first query.
                    </div>
                  </div>
                )}
                {!error && filteredData && (
                  <pre className="json-preview">
                    {JSON.stringify(filteredData, null, 2)}
                  </pre>
                )}
              </div>
            </div>

            <div className="panel glass">
              <div className="panel-header">
                <div>
                  <div className="panel-title">Snapshot</div>
                  <div className="panel-subtitle">Key metrics for quick decisioning.</div>
                </div>
              </div>
              <div className="panel-body panel-body--metrics">
                <Metric
                  label="Temperature"
                  value={data && "current" in data ? `${data.current.temperature} °C` : "—"}
                />
                <Metric
                  label="Feels like"
                  value={data && "current" in data ? `${data.current.feelslike} °C` : "—"}
                />
                <Metric
                  label="Humidity"
                  value={data && "current" in data ? `${data.current.humidity}%` : "—"}
                />
                <Metric
                  label="Wind"
                  value={
                    data && "current" in data
                      ? `${data.current.wind_speed} km/h ${data.current.wind_dir ?? ""}`
                      : "—"
                  }
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

type MetricProps = {
  label: string;
  value: string;
};

const Metric: React.FC<MetricProps> = ({ label, value }) => (
  <div className="metric-chip">
    <div className="metric-chip-label">{label}</div>
    <div className="metric-chip-value">{value}</div>
  </div>
);

