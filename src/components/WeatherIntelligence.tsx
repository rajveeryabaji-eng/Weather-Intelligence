import { useState, useEffect } from "react";
import { CurrentWeatherData, DailyForecastData, WeatherIntelligenceAdvice } from "../types";
import { generateWeatherAdvice } from "../utils/weatherUtils";
import { 
  Brain, 
  Shirt, 
  Compass, 
  ShieldAlert, 
  Heart, 
  CheckSquare, 
  Square,
  Sparkles,
  Info
} from "lucide-react";

interface WeatherIntelligenceProps {
  current: CurrentWeatherData;
  daily: DailyForecastData;
}

// Generate customizable checklists based on advice properties
function getChecklistItems(title: string, category: string): string[] {
  const lowercaseTitle = title.toLowerCase();
  
  if (category === "clothing") {
    if (lowercaseTitle.includes("hot")) {
      return ["Drink 2+ liters of water today", "Apply sweat-proof sunscreen", "Wear polarized sunglasses", "Grab a brimmed hat"];
    }
    if (lowercaseTitle.includes("warm")) {
      return ["Slip on lightweight tee/shorts", "Carry a light hydration bottle", "Apply basic SPF 15+"];
    }
    if (lowercaseTitle.includes("mild")) {
      return ["Layer up with cardigans/light windbreaker", "Adjust sleeve length as midday warms up"];
    }
    if (lowercaseTitle.includes("chilly")) {
      return ["Wear a wind-resistant jacket or coat", "Opt for heavy denims or lined trousers", "Close collar to keep breeze out"];
    }
    return ["Don heavy insulated puffer coat", "Put on thick wool socks & boots", "Bring thermal gloves & beanie", "Protect chin and neck with a scarf"];
  }

  if (category === "safety") {
    if (lowercaseTitle.includes("storm") || lowercaseTitle.includes("lightning")) {
      return ["Stay fully indoors in a sturdy building", "Unplug high-draw electrical gadgets", "Close windows and stay clear of glass frames", "Postpone outdoor commutes immediately"];
    }
    if (lowercaseTitle.includes("precipitation") || lowercaseTitle.includes("rain")) {
      return ["Locate and pack dry umbrella", "Wear waterproof boots or shoes", "Expect extra traffic delays and drive slowly"];
    }
    if (lowercaseTitle.includes("snow") || lowercaseTitle.includes("ice")) {
      return ["Check tire tread/pressure", "Use non-slip rubber boots", "Maximize distance from preceding cars", "Clear snow completely off windshield/roof"];
    }
    return ["Secure backyard trash cans or loose chairs", "Hold umbrellas with both hands", "Beware of falling tree limbs"];
  }

  if (category === "outdoor") {
    if (lowercaseTitle.includes("excellent") || lowercaseTitle.includes("clear")) {
      return ["Plan an outdoor workout or jog", "Clean or hang wet laundry outdoors", "Go for a brisk 20-minute walk"];
    }
    return ["Seek indoor alternatives (museum/gym)", "Reschedule lawn maintenance", "Enjoy indoor culinary trials"];
  }

  if (category === "health") {
    if (lowercaseTitle.includes("uv") && (lowercaseTitle.includes("high") || lowercaseTitle.includes("extreme"))) {
      return ["Reapply SPF 30+ every 120 minutes", "Avoid full sun exposure between 11 AM - 3 PM", "Seek deep shade during peak hours"];
    }
    return ["Maintain standard daily hydration", "Carry moisturizing lip balm", "Air out rooms if comfortable"];
  }

  return ["Check hourly weather updates", "Confirm travel schedules"];
}

export default function WeatherIntelligence({ current, daily }: WeatherIntelligenceProps) {
  const [advices, setAdvices] = useState<WeatherIntelligenceAdvice[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "clothing" | "outdoor" | "safety" | "health">("all");
  const [checkedStates, setCheckedStates] = useState<{ [key: string]: boolean }>({});

  // Generate advices whenever current or daily updates
  useEffect(() => {
    const generated = generateWeatherAdvice(current, daily);
    setAdvices(generated);
    // Reset checked items when new data loads
    setCheckedStates({});
  }, [current, daily]);

  const toggleCheck = (idKey: string) => {
    setCheckedStates(prev => ({
      ...prev,
      [idKey]: !prev[idKey]
    }));
  };

  // Filter conditions
  const filteredAdvices = advices.filter(item => {
    if (activeTab === "all") return true;
    return item.category === activeTab;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "clothing":
        return <Shirt className="h-4 w-4" />;
      case "outdoor":
        return <Compass className="h-4 w-4" />;
      case "safety":
        return <ShieldAlert className="h-4 w-4" />;
      case "health":
        return <Heart className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };

  const getSeverityClasses = (severity: string) => {
    switch (severity) {
      case "danger":
        return {
          card: "bg-white border-rose-200 border-l-[6px] border-l-rose-500",
          tag: "bg-rose-50 text-rose-800 border-rose-100",
          text: "text-rose-950",
        };
      case "warning":
        return {
          card: "bg-white border-amber-200 border-l-[6px] border-l-amber-500",
          tag: "bg-amber-50 text-amber-850 border-amber-100",
          text: "text-amber-950",
        };
      case "success":
        return {
          card: "bg-white border-emerald-200 border-l-[6px] border-l-emerald-500",
          tag: "bg-emerald-50 text-emerald-850 border-emerald-100",
          text: "text-emerald-950",
        };
      case "info":
      default:
        return {
          card: "bg-white border-slate-200 border-l-[6px] border-l-artistic-dark",
          tag: "bg-slate-50 text-slate-800 border-slate-100",
          text: "text-slate-900",
        };
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-[28px] p-8 shadow-xs space-y-6">
      
      {/* Header section with Artistic Flair branding */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-artistic-dark text-artistic-green rounded-xl shadow-xs">
            <Brain className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xs font-black text-artistic-dark uppercase tracking-[0.25em] flex items-center gap-1.5">
              WEATHER INTELLIGENCE BRIEFING
            </h2>
            <p className="text-[10px] text-slate-400 font-mono tracking-wide mt-0.5">
              ALGORITHMIC RECOMMENDATIONS TO OPTIMIZE DAILY PLANNING & SAFETY
            </p>
          </div>
        </div>

        {/* Action checklist stats */}
        <div className="flex items-center gap-2 text-[10px] bg-artistic-dark text-white px-4 py-2 rounded-full self-start sm:self-auto font-mono font-bold uppercase tracking-wider">
          <span className="text-slate-400">STATUS:</span>
          <span className="text-artistic-green">
            {Object.values(checkedStates).filter(Boolean).length} PREPARED
          </span>
        </div>
      </div>

      {/* Categories Filter Rail - Artistic Flair Tabs style */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: "all", label: "All Intelligence", icon: <Sparkles className="h-3.5 w-3.5" /> },
          { id: "clothing", label: "Clothing & Style", icon: <Shirt className="h-3.5 w-3.5" /> },
          { id: "outdoor", label: "Outdoor Prep", icon: <Compass className="h-3.5 w-3.5" /> },
          { id: "safety", label: "Safety Alert", icon: <ShieldAlert className="h-3.5 w-3.5" /> },
          { id: "health", label: "Sun & Health", icon: <Heart className="h-3.5 w-3.5" /> },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              id={`filter-tab-${tab.id}`}
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 cursor-pointer border ${
                isActive
                  ? "bg-artistic-dark text-artistic-green border-artistic-dark shadow-md"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 border-slate-200/70"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Briefings List */}
      <div className="space-y-5">
        {filteredAdvices.length === 0 ? (
          <div className="text-center py-10 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <Info className="h-8 w-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 font-sans">No briefings in this filter category</p>
            <button
              onClick={() => setActiveTab("all")}
              className="mt-2.5 text-xs font-black text-artistic-dark hover:text-indigo-600 uppercase tracking-widest cursor-pointer hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          filteredAdvices.map((advice, index) => {
            const styles = getSeverityClasses(advice.severity);
            const checklist = getChecklistItems(advice.title, advice.category);

            return (
              <div
                id={`advice-card-${advice.category}-${index}`}
                key={`${advice.category}-${index}`}
                className={`relative overflow-hidden rounded-[20px] border p-6 transition-all duration-300 ${styles.card} flex flex-col sm:flex-row gap-5 hover:shadow-xs`}
              >
                {/* Content block */}
                <div className="flex-1 space-y-4">
                  
                  {/* Category Pill and Urgency Indicator */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
                    <span className={`inline-flex items-center gap-1.5 text-[9px] uppercase font-black tracking-widest px-3 py-1 rounded border ${styles.tag}`}>
                      {getCategoryIcon(advice.category)}
                      <span>{advice.category}</span>
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono font-black uppercase tracking-widest">
                      SEVERITY: {advice.severity}
                    </span>
                  </div>

                  {/* Title and message */}
                  <div className="space-y-1.5">
                    <h3 className="text-base font-black text-artistic-dark font-display uppercase tracking-tight leading-tight">
                      {advice.title}
                    </h3>
                    <p className="text-sm text-slate-600 font-sans leading-relaxed">
                      {advice.message}
                    </p>
                  </div>

                  {/* Interactive actionable preparation list */}
                  {checklist.length > 0 && (
                    <div className="pt-4 border-t border-slate-100 space-y-3">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">
                        ACTION PREPARATION LIST
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {checklist.map((item, itemIdx) => {
                          const stateKey = `${advice.category}-${index}-${itemIdx}`;
                          const isDone = !!checkedStates[stateKey];

                          return (
                            <button
                              id={`checklist-item-${stateKey}`}
                              key={stateKey}
                              type="button"
                              onClick={() => toggleCheck(stateKey)}
                              className={`flex items-start text-left gap-2.5 p-3 rounded-xl text-xs font-bold uppercase tracking-wide cursor-pointer border transition-all duration-200 ${
                                isDone 
                                  ? "bg-slate-50 text-slate-400 border-slate-200 line-through decoration-slate-300 decoration-2" 
                                  : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                              }`}
                            >
                              <span className="flex-shrink-0 mt-0.5">
                                {isDone ? (
                                  <CheckSquare className="h-4 w-4 text-artistic-dark" />
                                ) : (
                                  <Square className="h-4 w-4 text-slate-300" />
                                )}
                              </span>
                              <span>{item}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
