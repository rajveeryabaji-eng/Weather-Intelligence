import React, { useState } from "react";
import { Search, MapPin, Loader2 } from "lucide-react";

interface SearchBarProps {
  onSearch: (cityName: string) => void;
  isLoading: boolean;
  error: string | null;
}

const POPULAR_CITIES = [
  { name: "New York", code: "US" },
  { name: "Tokyo", code: "JP" },
  { name: "London", code: "GB" },
  { name: "Sydney", code: "AU" },
  { name: "Paris", code: "FR" },
  { name: "Mumbai", code: "IN" },
];

export default function SearchBar({ onSearch, isLoading, error }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query.trim());
  };

  return (
    <div className="w-full bg-white border border-slate-200 rounded-[28px] p-8 shadow-xs transition-all">
      <form onSubmit={handleSubmit} className="relative flex flex-col md:flex-row items-center gap-6">
        <div className="relative flex-1 w-full group">
          <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none">
            {isLoading ? (
              <Loader2 className="h-6 w-6 text-artistic-dark animate-spin" />
            ) : (
              <Search className="h-6 w-6 text-slate-400 group-hover:text-artistic-dark transition-colors" />
            )}
          </div>
          <input
            id="city-search-input"
            type="text"
            className="w-full pl-9 pr-14 py-4 bg-transparent border-b-2 border-artistic-dark focus:border-artistic-green outline-none text-2xl md:text-3xl font-light tracking-tighter placeholder:text-slate-300 text-artistic-dark transition-all font-display"
            placeholder="SEARCH COORDINATES / CITY..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <button
          id="search-submit-btn"
          type="submit"
          disabled={isLoading || !query.trim()}
          className="absolute right-2 md:relative md:right-0 bg-artistic-dark text-white p-3.5 rounded-full hover:bg-artistic-green hover:text-artistic-dark disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center cursor-pointer shadow-sm"
          title="Search weather"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Search className="h-5 w-5" />
          )}
        </button>
      </form>

      {error && (
        <div id="search-error-box" className="mt-5 p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-start gap-2.5 animate-fadeIn">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span className="font-mono leading-relaxed">{error}</span>
        </div>
      )}

      {/* Popular Cities Quick Select list */}
      <div className="mt-6 pt-5 border-t border-slate-100">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3.5 flex items-center gap-1.5 font-sans">
          <MapPin className="h-3.5 w-3.5 text-artistic-dark" /> Quick suggestions:
        </p>
        <div className="flex flex-wrap gap-2.5">
          {POPULAR_CITIES.map((city) => (
            <button
              id={`quick-city-${city.name.toLowerCase().replace(/\s+/g, '-')}`}
              key={city.name}
              type="button"
              onClick={() => {
                setQuery(city.name);
                onSearch(city.name);
              }}
              disabled={isLoading}
              className="px-4 py-2 bg-slate-50 hover:bg-artistic-dark border border-slate-200 hover:border-artistic-dark rounded-xl text-xs text-slate-600 hover:text-white font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center gap-2 hover:-translate-y-0.5"
            >
              <span>{city.name}</span>
              <span className="text-[9px] text-slate-400 bg-slate-200/50 group-hover:bg-white/20 px-1.5 py-0.5 rounded font-mono uppercase">
                {city.code}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
