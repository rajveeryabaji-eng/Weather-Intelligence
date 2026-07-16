import { CurrentWeatherData, DailyForecastData, WeatherCodeDetails, WeatherIntelligenceAdvice } from "../types";

// WMO Weather Interpretation Codes (WMOCodes) mapping
export function getWeatherCodeDetails(code: number): WeatherCodeDetails {
  switch (code) {
    case 0:
      return {
        description: "Clear Sky",
        iconName: "Sun",
        bgGradient: "from-sky-400 via-amber-200 to-sky-500",
        cardBg: "bg-amber-50/80 border-amber-200",
        themeColor: "text-amber-600",
      };
    case 1:
      return {
        description: "Mainly Clear",
        iconName: "SunDim",
        bgGradient: "from-sky-400 via-sky-300 to-sky-500",
        cardBg: "bg-sky-50/80 border-sky-200",
        themeColor: "text-sky-600",
      };
    case 2:
      return {
        description: "Partly Cloudy",
        iconName: "CloudSun",
        bgGradient: "from-slate-400 via-sky-300 to-blue-400",
        cardBg: "bg-slate-50/80 border-slate-200",
        themeColor: "text-slate-600",
      };
    case 3:
      return {
        description: "Overcast",
        iconName: "Cloud",
        bgGradient: "from-slate-500 via-slate-400 to-slate-600",
        cardBg: "bg-slate-100/80 border-slate-300",
        themeColor: "text-slate-700",
      };
    case 45:
    case 48:
      return {
        description: "Foggy",
        iconName: "CloudFog",
        bgGradient: "from-zinc-500 via-zinc-300 to-slate-400",
        cardBg: "bg-zinc-50/90 border-zinc-200",
        themeColor: "text-zinc-600",
      };
    case 51:
    case 53:
    case 55:
      return {
        description: "Drizzle",
        iconName: "CloudDrizzle",
        bgGradient: "from-blue-400 via-slate-300 to-blue-500",
        cardBg: "bg-blue-50/80 border-blue-200",
        themeColor: "text-blue-600",
      };
    case 56:
    case 57:
      return {
        description: "Freezing Drizzle",
        iconName: "CloudSnow",
        bgGradient: "from-cyan-400 via-indigo-100 to-blue-500",
        cardBg: "bg-cyan-50/80 border-cyan-200",
        themeColor: "text-cyan-600",
      };
    case 61:
    case 63:
      return {
        description: "Rain",
        iconName: "CloudRain",
        bgGradient: "from-blue-600 via-sky-400 to-indigo-600",
        cardBg: "bg-blue-50/85 border-blue-300",
        themeColor: "text-blue-700",
      };
    case 65:
      return {
        description: "Heavy Rain",
        iconName: "CloudRainWind",
        bgGradient: "from-blue-800 via-indigo-500 to-slate-700",
        cardBg: "bg-indigo-50/90 border-indigo-300",
        themeColor: "text-indigo-800",
      };
    case 66:
    case 67:
      return {
        description: "Freezing Rain",
        iconName: "CloudSnow",
        bgGradient: "from-blue-500 via-cyan-200 to-indigo-600",
        cardBg: "bg-cyan-50/90 border-cyan-300",
        themeColor: "text-cyan-700",
      };
    case 71:
    case 73:
      return {
        description: "Light Snow",
        iconName: "Snowflake",
        bgGradient: "from-cyan-300 via-slate-100 to-blue-400",
        cardBg: "bg-sky-50/90 border-sky-100",
        themeColor: "text-sky-500",
      };
    case 75:
    case 77:
      return {
        description: "Heavy Snow",
        iconName: "Snowflake",
        bgGradient: "from-blue-300 via-zinc-100 to-slate-300",
        cardBg: "bg-white/90 border-slate-200",
        themeColor: "text-slate-600",
      };
    case 80:
    case 81:
    case 82:
      return {
        description: "Rain Showers",
        iconName: "CloudLightning",
        bgGradient: "from-blue-500 via-sky-300 to-blue-700",
        cardBg: "bg-blue-50/95 border-blue-200",
        themeColor: "text-blue-600",
      };
    case 85:
    case 86:
      return {
        description: "Snow Showers",
        iconName: "Snowflake",
        bgGradient: "from-sky-300 via-cyan-100 to-blue-500",
        cardBg: "bg-cyan-50/90 border-cyan-200",
        themeColor: "text-cyan-500",
      };
    case 95:
      return {
        description: "Thunderstorm",
        iconName: "CloudLightning",
        bgGradient: "from-indigo-950 via-slate-700 to-neutral-900",
        cardBg: "bg-indigo-950/20 border-indigo-800",
        themeColor: "text-indigo-400",
      };
    case 96:
    case 99:
      return {
        description: "Severe Thunderstorm",
        iconName: "CloudLightning",
        bgGradient: "from-purple-950 via-slate-800 to-neutral-900",
        cardBg: "bg-purple-950/20 border-purple-800",
        themeColor: "text-purple-400",
      };
    default:
      return {
        description: "Unknown Conditions",
        iconName: "CloudSun",
        bgGradient: "from-sky-400 via-teal-100 to-indigo-500",
        cardBg: "bg-slate-50/80 border-slate-200",
        themeColor: "text-slate-600",
      };
  }
}

// Recommendation engine analyzing real-time variables and daily parameters
export function generateWeatherAdvice(
  current: CurrentWeatherData,
  daily: DailyForecastData
): WeatherIntelligenceAdvice[] {
  const advices: WeatherIntelligenceAdvice[] = [];

  const temp = current.temperature;
  const code = current.weathercode;
  const wind = current.windspeed;

  // 1. Clothing advice based on temperature
  if (temp >= 30) {
    advices.push({
      title: "Extremely Hot Conditions",
      category: "clothing",
      message: "Wear extremely lightweight, light-colored, and loose-fitting clothing. Prioritize breathable fabrics like linen or high-tech moisture-wicking materials.",
      severity: "warning",
    });
  } else if (temp >= 22) {
    advices.push({
      title: "Warm Weather Clothing",
      category: "clothing",
      message: "Shorts, t-shirts, and breathable fabrics are ideal today. No layers needed for daytime outdoor activities.",
      severity: "success",
    });
  } else if (temp >= 14) {
    advices.push({
      title: "Mild Weather Layers",
      category: "clothing",
      message: "Perfect transitional weather. Opt for light layers—such as a light cardigan, windbreaker, or a long-sleeve tee—which can be easily removed.",
      severity: "info",
    });
  } else if (temp >= 5) {
    advices.push({
      title: "Chilly Day Protection",
      category: "clothing",
      message: "Keep warm with a medium weight coat, jacket, or heavy sweater. Consider wearing jeans or long pants to buffer the cool breeze.",
      severity: "info",
    });
  } else {
    advices.push({
      title: "Freezing Cold Alert",
      category: "clothing",
      message: "Wear heavy thermal layers: an insulated winter coat, thick scarf, gloves, and a beanie. Keep extremities fully protected from frostbite.",
      severity: "danger",
    });
  }

  // 2. Weather Code specific advice (Rain, Snow, Thunderstorms)
  const codeDetails = getWeatherCodeDetails(code);
  const isRain = [51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code);
  const isSnow = [56, 57, 66, 67, 71, 73, 75, 77, 85, 86].includes(code);
  const isStorm = [95, 96, 99].includes(code);

  if (isStorm) {
    advices.push({
      title: "Severe Lightning & Storm Alert",
      category: "safety",
      message: "Thunderstorms are present in your area. Secure loose outdoor objects, stay indoors, avoid taking baths/showers, and keep electronic appliances unplugged during active lightning.",
      severity: "danger",
    });
  } else if (isRain) {
    advices.push({
      title: "Precipitation Alert",
      category: "safety",
      message: "Wet conditions active. Pack an umbrella, wear water-resistant outerwear, and expect reduced visibility and slippery surfaces during your commute.",
      severity: "warning",
    });
  } else if (isSnow) {
    advices.push({
      title: "Snow and Ice Hazard",
      category: "safety",
      message: "Snowfall or freezing rain is creating hazardous road conditions. Wear boots with non-slip rubber soles and maximize stopping distances while driving.",
      severity: "danger",
    });
  } else if (code <= 1) {
    advices.push({
      title: "Excellent Outdoor Potential",
      category: "outdoor",
      message: "Crystal clear conditions are perfect for hiking, running, general outdoor tasks, or drying laundry outdoors.",
      severity: "success",
    });
  }

  // 3. UV Index advice (if daily forecast has uv_index_max)
  if (daily.uv_index_max && daily.uv_index_max.length > 0) {
    const todayUV = daily.uv_index_max[0];
    if (todayUV >= 8) {
      advices.push({
        title: "Very High UV Radiation",
        category: "health",
        message: `Today's UV index peaks at a dangerous ${todayUV}. Apply SPF 30+ sunscreen generously every 2 hours, wear broad-brimmed hats and polarized sunglasses, and seek shade between 11 AM and 4 PM.`,
        severity: "danger",
      });
    } else if (todayUV >= 5) {
      advices.push({
        title: "Moderate UV Exposure",
        category: "health",
        message: `Peak UV is ${todayUV}. Sun protection is recommended. Apply SPF 15+ sunscreen and wear sunglasses if spending more than 20 minutes outdoors.`,
        severity: "warning",
      });
    } else {
      advices.push({
        title: "Low UV Radiation",
        category: "health",
        message: `UV levels are low (${todayUV}). Minimal sun hazard, but safe outdoor habits are always beneficial.`,
        severity: "success",
      });
    }
  }

  // 4. Wind advisory
  if (wind >= 25) {
    advices.push({
      title: "High Wind Advisory",
      category: "safety",
      message: `Blowing winds of ${wind} km/h can dislodge loose tree limbs or trash bins. Hold umbrellas firmly, drive slowly on exposed bridges, and avoid any controlled burning.`,
      severity: "warning",
    });
  } else if (wind >= 10 && temp >= 20 && code <= 3) {
    advices.push({
      title: "Pleasant Summer Breeze",
      category: "outdoor",
      message: "A delightful light breeze makes outdoor dining or sporting events highly refreshing today.",
      severity: "success",
    });
  }

  // 5. Day/Night forecast trends (Apparent temp vs Actual temp or precipitation trends)
  if (daily.precipitation_probability_max && daily.precipitation_probability_max.length > 1) {
    const tomorrowRainProb = daily.precipitation_probability_max[1];
    if (tomorrowRainProb >= 70 && !isRain) {
      advices.push({
        title: "Rain Forecast Tomorrow",
        category: "outdoor",
        message: `High chance of rain tomorrow (${tomorrowRainProb}%). Complete outdoor chores, car washes, or travel arrangements today while conditions remain dry.`,
        severity: "info",
      });
    }
  }

  // If we don't have enough advices, add a generic friendly wellness prompt
  if (advices.length < 2) {
    advices.push({
      title: "Daily Wellness Guide",
      category: "health",
      message: "Stay hydrated throughout the day and keep track of local air quality. A short brisk walk contributes to excellent mental clarity.",
      severity: "info",
    });
  }

  return advices;
}

// Convert a date string "YYYY-MM-DD" to short weekday string (e.g., "Monday" or "Mon")
export function formatWeekday(dateStr: string, format: "short" | "long" = "short"): string {
  const date = new Date(dateStr + "T00:00:00");
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", { weekday: format });
}

// Simple weather code category checks
export function isWeatherType(code: number, type: "rain" | "snow" | "cloud" | "clear"): boolean {
  if (type === "clear") return code <= 1;
  if (type === "cloud") return [2, 3, 45, 48].includes(code);
  if (type === "rain") return [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code);
  if (type === "snow") return [56, 57, 66, 67, 71, 73, 75, 77, 85, 86].includes(code);
  return false;
}
