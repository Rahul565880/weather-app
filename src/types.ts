export type EndpointId = "current" | "forecast" | "historical" | "marine" | "location";

export interface Endpoint {
  id: EndpointId;
  label: string;
}

export interface WeatherMode {
  id: "all" | "cool" | "warm" | "hot";
  label: string;
}

export interface WeatherLocation {
  name: string;
  country: string;
  region?: string;
  lat?: string;
  lon?: string;
  timezone_id?: string;
}

export interface WeatherCurrent {
  temperature: number;
  feelslike: number;
  humidity: number;
  wind_speed: number;
  wind_dir?: string;
  weather_descriptions?: string[];
}

export interface WeatherResponseBase {
  request?: {
    type: string;
    query: string;
    language: string;
    unit: string;
  };
  location?: WeatherLocation;
}

export interface WeatherCurrentResponse extends WeatherResponseBase {
  current: WeatherCurrent;
}

export type WeatherResponse = WeatherResponseBase | WeatherCurrentResponse | any;

