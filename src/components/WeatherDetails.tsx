import { CityInfo, WeatherResponse } from "../types";
import {
  getWeatherCodeDetails,
  formatWeekday
} from "../utils/weatherUtils";
import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudSnow,
  CloudRain,
  Snowflake,
  CloudLightning,
  Wind,
  Thermometer,
  Droplets,
  Compass,
  Sunrise,
  Sunset
} from "lucide-react";

// Dynamically resolve icon based on string name
export function WeatherIcon({ name, className = "h-8 w-8" }: { name: string; className?: string }) {
  switch (name) {
    case "Sun":
      return <Sun className={`${className} text-amber-500`} />;
    case "SunDim":
      return <Sun className={`${className} text-amber-400`} />;
    case "CloudSun":
      return <CloudSun className={`${className} text-sky-400`} />;
    case "Cloud":
      return <Cloud className={`${className} text-slate-400`} />;
    case "CloudFog":
      return <CloudFog className={`${className} text-slate-300`} />;
    case "CloudDrizzle":
      return <CloudDrizzle className={`${className} text-blue-400`} />;
    case "CloudRain":
    case "CloudRainWind":
      return <CloudRain className={`${className} text-blue-500`} />;
    case "Snowflake":
      return <Snowflake className={`${className} text-cyan-300`} />;
    case "CloudLightning":
      return <CloudLightning className={`${className} text-indigo-500`} />;
    default:
      return <CloudSun className={`${className} text-slate-400`} />;
  }
}

interface WeatherDetailsProps {
  city: CityInfo;
  weather: WeatherResponse;
  isCelsius: boolean;
  onToggleUnit: () => void;
}

export default function WeatherDetails({
  city,
  weather,
  isCelsius,
  onToggleUnit,
}: WeatherDetailsProps) {
  const current = weather.current_weather;
  const daily = weather.daily;
  const details = getWeatherCodeDetails(current.weathercode);

  const formatTemp = (celsius: number) => {
    if (isCelsius) return `${Math.round(celsius)}°C`;
    const fahrenheit = (celsius * 9) / 5 + 32;
    return `${Math.round(fahrenheit)}°F`;
  };

  const getWindDirectionStr = (deg: number) => {
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    const index = Math.round(((deg % 360) / 45)) % 8;
    return directions[index];
  };

  // Extract variables safely with default fallbacks
  const maxTempToday = daily.temperature_2m_max?.[0] ?? current.temperature;
  const minTempToday = daily.temperature_2m_min?.[0] ?? current.temperature;
  const uvIndex = daily.uv_index_max?.[0] ?? 0;
  const precipProb = daily.precipitation_probability_max?.[0] ?? 0;
  
  const sunriseTime = daily.sunrise?.[0]
    ? new Date(daily.sunrise[0]).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "N/A";
  const sunsetTime = daily.sunset?.[0]
    ? new Date(daily.sunset[0]).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "N/A";

  const apparentMax = daily.apparent_temperature_max?.[0] ?? maxTempToday;
  const apparentMin = daily.apparent_temperature_min?.[0] ?? minTempToday;

  // UV risk label generator
  const getUVLevel = (uv: number) => {
    if (uv <= 2) return { label: "Low", color: "bg-emerald-50 text-emerald-800 border-emerald-100" };
    if (uv <= 5) return { label: "Moderate", color: "bg-amber-50 text-amber-800 border-amber-100" };
    if (uv <= 7) return { label: "High", color: "bg-orange-50 text-orange-800 border-orange-100" };
    if (uv <= 10) return { label: "Very High", color: "bg-rose-50 text-rose-800 border-rose-100" };
    return { label: "Extreme", color: "bg-purple-50 text-purple-800 border-purple-100" };
  };

  const uvDetails = getUVLevel(uvIndex);
  const currentTempDisplay = isCelsius ? Math.round(current.temperature) : Math.round((current.temperature * 9) / 5 + 32);

  return (
    <div className="space-y-8">
      {/* Primary Hero Header mimicking Denmark/Copenhagen Artistic layout */}
      <div id="weather-hero" className="relative overflow-hidden rounded-[32px] bg-white border border-slate-200 p-8 md:p-12 text-artistic-dark shadow-xs transition-all duration-700">
        
        {/* Massive watermark temperature text behind title */}
        <div className="absolute -top-12 md:-top-16 right-4 md:right-8 text-[180px] md:text-[280px] font-black text-slate-100/50 select-none pointer-events-none font-display leading-none">
          {currentTempDisplay}°
        </div>

        <div className="relative z-10 flex flex-col justify-between h-full space-y-12">
          
          {/* Top segment with location label and toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">
                COORDINATES & INDEX
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full"></span>
              <span className="text-[10px] font-bold text-slate-500 font-mono">
                {city.latitude.toFixed(2)}°N {city.longitude.toFixed(2)}°E
              </span>
            </div>
            
            <button
              id="temp-toggle-btn"
              onClick={onToggleUnit}
              type="button"
              className="px-4 py-2 text-[10px] font-black uppercase tracking-wider bg-artistic-dark hover:bg-artistic-green text-white hover:text-artistic-dark rounded-xl transition-all duration-300 cursor-pointer shadow-sm hover:-translate-y-0.5"
              title="Toggle temperature unit"
            >
              Convert to {isCelsius ? "°F" : "°C"}
            </button>
          </div>

          {/* Huge Main Header */}
          <div className="pt-4">
            <h1 id="hero-city-name" className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-4 font-display uppercase break-words">
              {city.name}
            </h1>
            
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 pt-2">
              <p id="hero-date-desc" className="text-xs tracking-[0.2em] font-black uppercase text-slate-400">
                {city.country} / {formatWeekday(current.time.split("T")[0], "long")}
              </p>
              <div className="hidden md:block h-[1px] flex-1 bg-slate-200"></div>
              <div className="flex items-center gap-3">
                <WeatherIcon name={details.iconName} className="h-6 w-6" />
                <p id="hero-weather-desc" className="text-xs font-black uppercase tracking-[0.15em] text-artistic-dark bg-artistic-green px-3 py-1 rounded-sm">
                  {details.description}
                </p>
              </div>
            </div>
          </div>

          {/* Core high/low ranges */}
          <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
            <div className="px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200/60">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Low</p>
              <p className="text-sm font-black font-mono text-slate-700">{formatTemp(minTempToday)}</p>
            </div>
            <div className="px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200/60">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">High</p>
              <p className="text-sm font-black font-mono text-slate-700">{formatTemp(maxTempToday)}</p>
            </div>
            <div className="px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200/60">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Local Time</p>
              <p className="text-sm font-black font-mono text-slate-700">{current.time.split("T")[1] || "Current"}</p>
            </div>
          </div>

        </div>
      </div>

      {/* Intelligence Grid (4 Core Cards styled with solid borders & minimal badges) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Apparent Temp / Feel Card */}
        <div id="card-feel" className="bg-white border border-slate-200 rounded-2xl p-6 transition-all hover:border-slate-300 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Thermal Index</span>
            <Thermometer className="h-5 w-5 text-slate-400" />
          </div>
          <div>
            <p className="text-3xl font-black text-artistic-dark font-display leading-none">
              {formatTemp(current.temperature)}
            </p>
            <p className="text-[11px] text-slate-500 mt-2 font-sans">
              Apparent feel hits <span className="font-bold text-slate-800">{formatTemp((apparentMax + apparentMin) / 2)}</span>
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
            <span>Daily range</span>
            <span>{formatTemp(apparentMin)} - {formatTemp(apparentMax)}</span>
          </div>
        </div>

        {/* Wind Velocity Card */}
        <div id="card-wind" className="bg-white border border-slate-200 rounded-2xl p-6 transition-all hover:border-slate-300 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Wind Velocity</span>
            <Wind className="h-5 w-5 text-slate-400" />
          </div>
          <div>
            <p className="text-3xl font-black text-artistic-dark font-display leading-none">
              {current.windspeed} <span className="text-xs font-bold text-slate-400 uppercase">km/h</span>
            </p>
            <p className="text-[11px] text-slate-500 mt-2 flex items-center gap-1.5 font-sans">
              <Compass className="h-4 w-4 text-slate-400" />
              <span>Bearing {current.winddirection}° ({getWindDirectionStr(current.winddirection)})</span>
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
            <span>Gust Limit</span>
            <span>{daily.wind_speed_10m_max?.[0] ? `${daily.wind_speed_10m_max[0]} km/h` : "N/A"}</span>
          </div>
        </div>

        {/* UV Exposure Card */}
        <div id="card-uv" className="bg-white border border-slate-200 rounded-2xl p-6 transition-all hover:border-slate-300 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">UV Exposure</span>
            <Sun className="h-5 w-5 text-slate-400" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-black text-artistic-dark font-display leading-none">{uvIndex}</p>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase ${uvDetails.color}`}>
                {uvDetails.label}
              </span>
            </div>
            {/* Minimal UV progress bar with neon style */}
            <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
              <div 
                className="bg-artistic-dark h-full rounded-full transition-all duration-500" 
                style={{ width: `${Math.min((uvIndex / 12) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
            <span>Peak Sun</span>
            <span>11:00 - 15:00</span>
          </div>
        </div>

        {/* Precipitation / Suntimes Card */}
        <div id="card-precip" className="bg-white border border-slate-200 rounded-2xl p-6 transition-all hover:border-slate-300 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Precipitation</span>
            <Droplets className="h-5 w-5 text-slate-400" />
          </div>
          <div>
            <p className="text-3xl font-black text-artistic-dark font-display leading-none">
              {precipProb}<span className="text-xs font-bold text-slate-400">%</span>
            </p>
            <p className="text-[11px] text-slate-500 mt-2 font-sans">
              Sunrise: <span className="font-bold text-slate-700">{sunriseTime}</span>
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
            <span>Sunset window</span>
            <span>{sunsetTime}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
