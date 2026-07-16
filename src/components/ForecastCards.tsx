import { DailyForecastData } from "../types";
import { getWeatherCodeDetails, formatWeekday } from "../utils/weatherUtils";
import { WeatherIcon } from "./WeatherDetails";
import { CalendarRange, Sparkles } from "lucide-react";

interface ForecastCardsProps {
  daily: DailyForecastData;
  isCelsius: boolean;
}

export default function ForecastCards({ daily, isCelsius }: ForecastCardsProps) {
  const days = daily.time;

  // Convert temperature helper
  const formatTemp = (celsius: number) => {
    if (isCelsius) return `${Math.round(celsius)}°`;
    const fahrenheit = (celsius * 9) / 5 + 32;
    return `${Math.round(fahrenheit)}°`;
  };

  // Calculate weekly high and low for temperature range bars
  const weekMin = daily.temperature_2m_min.length > 0 
    ? Math.min(...daily.temperature_2m_min) 
    : 0;
  const weekMax = daily.temperature_2m_max.length > 0 
    ? Math.max(...daily.temperature_2m_max) 
    : 100;
  const totalWeekRange = weekMax - weekMin;

  // Render secondary information (UV, Precipitation probability) safely
  const getPrecipColor = (prob: number) => {
    if (prob <= 20) return "text-slate-400";
    if (prob <= 50) return "text-slate-800 font-bold";
    return "text-artistic-dark font-black underline decoration-artistic-green decoration-2";
  };

  return (
    <div className="bg-white border border-slate-200 rounded-[28px] p-8 shadow-xs space-y-6">
      {/* Forecast header with Artistic Flair upper-tracking styling */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <CalendarRange className="h-5 w-5 text-artistic-dark" />
          <h2 className="text-xs font-black text-artistic-dark uppercase tracking-[0.25em]">
            7-Day Extended Forecast
          </h2>
        </div>
        <div className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-wider bg-artistic-dark text-artistic-green px-3 py-1 rounded-sm">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Intelligent Ambient Ranges</span>
        </div>
      </div>

      {/* Grid container with horizontal scrolling support on mobile */}
      <div 
        id="forecast-list-container"
        className="flex flex-row md:flex-col gap-3.5 overflow-x-auto md:overflow-x-visible pb-3 md:pb-0 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-slate-200"
      >
        {days.map((dayStr, i) => {
          const maxTemp = daily.temperature_2m_max[i];
          const minTemp = daily.temperature_2m_min[i];
          const weatherCode = daily.weathercode[i];
          const codeDetails = getWeatherCodeDetails(weatherCode);

          // Calculate offset percentages for temperature range track
          const barLeft = totalWeekRange === 0 ? 0 : ((minTemp - weekMin) / totalWeekRange) * 100;
          const barWidth = totalWeekRange === 0 ? 100 : ((maxTemp - minTemp) / totalWeekRange) * 100;

          // Short Date format (e.g. Jul 16)
          const date = new Date(dayStr + "T00:00:00");
          const shortDateStr = isNaN(date.getTime()) 
            ? dayStr 
            : date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

          // Today indicator tag
          const isToday = i === 0;

          return (
            <div
              id={`forecast-day-card-${i}`}
              key={dayStr}
              className={`flex-shrink-0 w-[170px] md:w-full snap-start rounded-[16px] p-4.5 transition-all duration-300 ${
                isToday 
                  ? "bg-slate-50 border-2 border-artistic-dark shadow-xs" 
                  : "bg-white hover:bg-slate-50 border border-slate-200/70"
              }`}
            >
              {/* Desktop layout: horizontal flex row */}
              <div className="hidden md:flex md:items-center justify-between gap-4">
                
                {/* 1. Day of week & date with high density type */}
                <div className="w-[130px]">
                  <p className="font-bold text-artistic-dark uppercase tracking-wider text-xs flex items-center gap-2">
                    {formatWeekday(dayStr, "long")}
                    {isToday && (
                      <span className="text-[9px] bg-artistic-green text-artistic-dark px-2 py-0.5 rounded-sm font-black uppercase tracking-widest scale-90">
                        TDY
                      </span>
                    )}
                  </p>
                  <p className="text-[10px] text-slate-400 font-mono tracking-wider mt-0.5">{shortDateStr}</p>
                </div>

                {/* 2. Weather condition details */}
                <div className="flex items-center gap-2.5 w-[160px]">
                  <WeatherIcon name={codeDetails.iconName} className="h-5 w-5 flex-shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600 truncate" title={codeDetails.description}>
                    {codeDetails.description}
                  </span>
                </div>

                {/* 3. Precipitation probability (if present) */}
                {daily.precipitation_probability_max && (
                  <div className="text-center w-[70px]">
                    <span className={`text-xs font-mono font-bold ${getPrecipColor(daily.precipitation_probability_max[i])}`}>
                      {daily.precipitation_probability_max[i]}%
                    </span>
                    <p className="text-[8px] text-slate-400 uppercase tracking-widest font-black">Precip</p>
                  </div>
                )}

                {/* 4. UV index (if present) */}
                {daily.uv_index_max && (
                  <div className="text-center w-[50px]">
                    <span className="text-xs text-artistic-dark font-black font-mono">
                      {Math.round(daily.uv_index_max[i])}
                    </span>
                    <p className="text-[8px] text-slate-400 uppercase tracking-widest font-black">UV</p>
                  </div>
                )}

                {/* 5. Minimal temperature readout */}
                <div className="w-[50px] text-right font-mono text-xs font-bold text-slate-400">
                  {formatTemp(minTemp)}
                </div>

                {/* 6. Minimalistic High-contrast Temperature visual bar */}
                <div className="flex-1 max-w-[200px] h-1.5 bg-slate-100 rounded-full relative overflow-hidden" title={`Weekly range: ${formatTemp(weekMin)} to ${formatTemp(weekMax)}`}>
                  <div 
                    className="absolute h-full bg-artistic-dark rounded-full"
                    style={{
                      left: `${barLeft}%`,
                      width: `${barWidth}%`
                    }}
                  ></div>
                </div>

                {/* 7. Maximum temperature readout */}
                <div className="w-[50px] text-right font-mono text-xs font-black text-artistic-dark">
                  {formatTemp(maxTemp)}
                </div>

              </div>

              {/* Mobile Layout: vertical stack optimized for scrolling */}
              <div className="flex md:hidden flex-col items-center justify-between text-center h-full gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-artistic-dark text-xs uppercase tracking-wide">
                    {formatWeekday(dayStr, "short")}
                  </span>
                  {isToday && (
                    <span className="text-[8px] bg-artistic-green text-artistic-dark px-1.5 py-0.5 rounded-sm font-black uppercase">
                      TDY
                    </span>
                  )}
                </div>
                <p className="text-[9px] text-slate-400 font-mono -mt-1">{shortDateStr}</p>
                
                <WeatherIcon name={codeDetails.iconName} className="h-6 w-6 my-1" />
                
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 max-w-[130px] truncate">
                  {codeDetails.description}
                </span>

                {daily.precipitation_probability_max && (
                  <span className={`text-[10px] font-mono ${getPrecipColor(daily.precipitation_probability_max[i])}`}>
                    ☔ {daily.precipitation_probability_max[i]}%
                  </span>
                )}

                <div className="flex items-center justify-center gap-1.5 mt-2 font-mono text-xs border-t border-slate-100 pt-2 w-full">
                  <span className="text-slate-400 font-bold">{formatTemp(minTemp)}</span>
                  <span className="text-slate-300">|</span>
                  <span className="font-black text-artistic-dark">{formatTemp(maxTemp)}</span>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
