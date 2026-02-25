import type { EndpointId, WeatherResponse } from "./types";

const BASE_URL = "https://api.weatherstack.com";

export interface FetchWeatherParams {
  endpoint: EndpointId;
  query: string;
  date?: string;
}

export async function fetchWeather(params: FetchWeatherParams): Promise<WeatherResponse> {
  const apiKey = import.meta.env.VITE_WEATHERSTACK_API_KEY ?? "f068eb8825d23a97e364384eb7948b49";
  if (!apiKey) {
    throw new Error("Missing Weatherstack API key. Set VITE_WEATHERSTACK_API_KEY in your env.");
  }

  const { endpoint, query, date } = params;
  const url = buildUrl({ endpoint, query, date, apiKey });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather request failed with status ${response.status}`);
  }

  const json = await response.json();
  if (json.error) {
    throw new Error(json.error.info ?? "Weatherstack API returned an error.");
  }

  return json as WeatherResponse;
}

function buildUrl(args: { endpoint: EndpointId; query: string; date?: string; apiKey: string }): string {
  const { endpoint, query, date, apiKey } = args;

  const searchParams = new URLSearchParams();
  searchParams.set("access_key", apiKey);

  switch (endpoint) {
    case "current":
      searchParams.set("query", query);
      return `${BASE_URL}/current?${searchParams.toString()}`;
    case "forecast":
      searchParams.set("query", query);
      if (date) searchParams.set("forecast_start", date);
      searchParams.set("forecast_days", "5");
      return `${BASE_URL}/forecast?${searchParams.toString()}`;
    case "historical":
      searchParams.set("query", query);
      if (date) {
        searchParams.set("historical_date", date);
      }
      return `${BASE_URL}/historical?${searchParams.toString()}`;
    case "marine":
      searchParams.set("query", query);
      return `${BASE_URL}/marine?${searchParams.toString()}`;
    case "location":
      searchParams.set("query", query);
      return `${BASE_URL}/autocomplete?${searchParams.toString()}`;
    default:
      searchParams.set("query", query);
      return `${BASE_URL}/current?${searchParams.toString()}`;
  }
}

