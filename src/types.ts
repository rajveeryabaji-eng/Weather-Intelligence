export interface CityInfo {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
  country_code?: string;
}

export interface CurrentWeatherData {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  is_day: number;
  time: string;
}

export interface DailyForecastData {
  time: string[];
  weathercode: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  apparent_temperature_max?: number[];
  apparent_temperature_min?: number[];
  precipitation_probability_max?: number[];
  uv_index_max?: number[];
  wind_speed_10m_max?: number[];
  sunrise?: string[];
  sunset?: string[];
}

export interface WeatherResponse {
  current_weather: CurrentWeatherData;
  daily: DailyForecastData;
  timezone: string;
}

export interface WeatherIntelligenceAdvice {
  title: string;
  category: "clothing" | "outdoor" | "safety" | "health";
  message: string;
  severity: "info" | "success" | "warning" | "danger";
}

export interface WeatherCodeDetails {
  description: string;
  iconName: string;
  bgGradient: string;
  cardBg: string;
  themeColor: string;
}
