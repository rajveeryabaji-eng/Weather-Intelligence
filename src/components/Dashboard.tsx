import { useState, useEffect } from "react";
import { CityInfo, WeatherResponse } from "../types";
import SearchBar from "./SearchBar";
import WeatherDetails from "./WeatherDetails";
import ForecastCards from "./ForecastCards";
import WeatherIntelligence from "./WeatherIntelligence";
import { History, Trash2, Loader2, Sparkles, MapPin } from "lucide-react";

const RECENT_KEY = "weather_intelligence_recent_searches";
const UNIT_KEY = "weather_intelligence_is_celsius";
const DEFAULT_CITY: CityInfo = {
  name: "London",
  latitude: 51.50853,
  longitude: -0.12574,
  country: "United Kingdom",
  admin1: "England",
  country_code: "GB",
};

export default function Dashboard() {
  const [selectedCity, setSelectedCity] = useState<CityInfo | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null);
  const [isCelsius, setIsCelsius] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<CityInfo[]>([]);

  // 1. Initial mounting setups
  useEffect(() => {
    // Load local storage states
    const cachedUnit = localStorage.getItem(UNIT_KEY);
    if (cachedUnit !== null) {
      setIsCelsius(cachedUnit === "true");
    }

    const cachedRecent = localStorage.getItem(RECENT_KEY);
    let loadedRecent: CityInfo[] = [];
    if (cachedRecent) {
      try {
        loadedRecent = JSON.parse(cachedRecent);
        setRecentSearches(loadedRecent);
      } catch (e) {
        console.error("Failed to parse cached recent searches", e);
      }
    }

    // Default load: Prefer most recent search, fallback to London
    const initialCity = loadedRecent.length > 0 ? loadedRecent[0] : DEFAULT_CITY;
    triggerFullFetch(initialCity);
  }, []);

  // 2. Fetch coordinator
  const triggerFullFetch = async (city: CityInfo) => {
    setIsLoading(true);
    setError(null);
    setSelectedCity(city);

    try {
      // Fetch forecast metrics
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,precipitation_probability_max,uv_index_max,wind_speed_10m_max,sunrise,sunset&timezone=auto`;
      const res = await fetch(url);
      
      if (!res.ok) {
        throw new Error("Meteo forecast API returned error response.");
      }

      const data: WeatherResponse = await res.json();
      
      if (!data.current_weather || !data.daily) {
        throw new Error("Invalid forecast payload format received from Open-Meteo.");
      }

      setWeatherData(data);

      // Save to recently searched cities cache
      updateRecentSearches(city);
    } catch (err: any) {
      console.error(err);
      setError(
        "Failed to fetch forecast information for " + city.name + ". Please confirm your network status and try again."
      );
      // Reset weather data if the search is invalid or fails completely
      setWeatherData(null);
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Geocode a search string
  const handleSearchCity = async (cityName: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en`;
      const geoRes = await fetch(geoUrl);

      if (!geoRes.ok) {
        throw new Error("Geocoding service returned error response.");
      }

      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError(`No coordinates found for "${cityName}". Please double check spelling or try a larger neighboring city.`);
        setIsLoading(false);
        return;
      }

      // Format first valid result
      const topMatch = geoData.results[0];
      const cityDetails: CityInfo = {
        name: topMatch.name,
        latitude: topMatch.latitude,
        longitude: topMatch.longitude,
        country: topMatch.country || "Unknown",
        admin1: topMatch.admin1,
        country_code: topMatch.country_code,
      };

      // Trigger forecast retrieval
      await triggerFullFetch(cityDetails);
    } catch (err: any) {
      console.error(err);
      setError("The geocoding search failed due to a connection timeout. Please check your internet connection.");
      setIsLoading(false);
    }
  };

  // 4. Update the recent searches cache
  const updateRecentSearches = (city: CityInfo) => {
    setRecentSearches((prev) => {
      // Remove duplication
      const filtered = prev.filter(
        (item) => item.latitude !== city.latitude || item.longitude !== city.longitude
      );
      const updated = [city, ...filtered].slice(0, 5); // Keep top 5 searches
      localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const clearRecentSearches = () => {
    localStorage.removeItem(RECENT_KEY);
    setRecentSearches([]);
  };

  return (
    <div className="space-y-8">
      
      {/* Search Header Container Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Main Search Panel (Takes up 3 cols on desktop) */}
        <div className="lg:col-span-3 space-y-8">
          <SearchBar onSearch={handleSearchCity} isLoading={isLoading} error={error} />
          
          {/* Skeleton or Active dashboard display */}
          {isLoading ? (
            <div className="bg-white border border-slate-200 rounded-[32px] p-8 md:p-12 space-y-8 animate-pulse">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <div className="space-y-3 w-1/2">
                  <div className="h-3.5 bg-slate-200 rounded-sm w-1/4"></div>
                  <div className="h-10 bg-slate-200 rounded-lg w-3/4"></div>
                  <div className="h-3 bg-slate-200 rounded-sm w-1/2"></div>
                </div>
                <div className="h-12 bg-slate-200 rounded-xl w-32"></div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-28 bg-slate-200 rounded-[20px]"></div>
                ))}
              </div>
              <div className="h-56 bg-slate-200 rounded-[24px]"></div>
            </div>
          ) : weatherData && selectedCity ? (
            <div className="space-y-8 animate-fadeIn">
              <WeatherDetails
                city={selectedCity}
                weather={weatherData}
                isCelsius={isCelsius}
                onToggleUnit={handleToggleUnit}
              />
              
              <WeatherIntelligence
                current={weatherData.current_weather}
                daily={weatherData.daily}
              />

              <ForecastCards daily={weatherData.daily} isCelsius={isCelsius} />
            </div>
          ) : (
            <div className="bg-white border border-slate-200 border-dashed rounded-[32px] p-12 text-center">
              <MapPin className="h-10 w-10 text-slate-300 mx-auto mb-4" />
              <p className="text-sm font-black text-artistic-dark uppercase tracking-[0.2em] font-sans">
                Search above to load Weather Intelligence
              </p>
              <p className="text-xs text-slate-400 font-mono tracking-wide mt-2 max-w-md mx-auto leading-relaxed">
                Enter any coordinates or city name to retrieve algorithmic planning insights, solar UV warnings, and customized visual outlooks.
              </p>
            </div>
          )}
        </div>

        {/* Recent Searches Sidebar Panel (Takes up 1 col on desktop) */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-[24px] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-1.5 font-sans">
              <History className="h-4 w-4 text-artistic-dark" /> Recent Queries
            </h3>
            {recentSearches.length > 0 && (
              <button
                id="clear-recents-btn"
                onClick={clearRecentSearches}
                type="button"
                className="text-slate-400 hover:text-rose-600 p-1 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
                title="Clear history list"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>

          {recentSearches.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              <MapPin className="h-6 w-6 mx-auto mb-2 text-slate-300" />
              <p className="font-mono text-[10px] uppercase tracking-wider leading-relaxed">Empty history</p>
            </div>
          ) : (
            <div id="recent-search-list" className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
              {recentSearches.map((city, idx) => {
                const isSelected = selectedCity?.latitude === city.latitude && selectedCity?.longitude === city.longitude;
                return (
                  <button
                    id={`recent-item-${city.name.toLowerCase().replace(/\s+/g, '-')}`}
                    key={`${city.latitude}-${city.longitude}-${idx}`}
                    type="button"
                    onClick={() => triggerFullFetch(city)}
                    className={`w-full p-3.5 text-left rounded-xl border text-xs transition-all flex items-center justify-between group cursor-pointer ${
                      isSelected
                        ? "bg-artistic-dark border-artistic-dark text-white font-bold"
                        : "bg-slate-50 hover:bg-slate-100 border-slate-200/50 hover:border-slate-300 text-slate-700 font-bold"
                    }`}
                  >
                    <div className="truncate pr-2">
                      <p className="truncate font-sans uppercase tracking-wider text-[11px]">{city.name}</p>
                      <p className={`text-[9px] font-sans truncate font-medium mt-0.5 ${isSelected ? "text-slate-300" : "text-slate-400"}`}>
                        {city.admin1 ? `${city.admin1}, ` : ""}{city.country}
                      </p>
                    </div>
                    <span className={`text-[8px] px-1.5 py-0.5 rounded font-mono uppercase font-black tracking-widest ${
                      isSelected 
                        ? "bg-artistic-green text-artistic-dark" 
                        : "bg-slate-200 text-slate-500 group-hover:bg-artistic-dark group-hover:text-white"
                    } transition-all`}>
                      {city.country_code || "Loc"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </div>
  );

  function handleToggleUnit() {
    setIsCelsius((prev) => {
      const newUnit = !prev;
      localStorage.setItem(UNIT_KEY, String(newUnit));
      return newUnit;
    });
  }
}
