import Dashboard from "./components/Dashboard";
import { Globe2, Layers, Cpu } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-artistic-bg text-artistic-dark font-sans selection:bg-artistic-green selection:text-artistic-dark pb-16 transition-all">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-8 space-y-8">
        
        {/* Artistic Navigation/Brand Header */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white border border-slate-200 px-8 py-6 rounded-[24px] shadow-xs">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-artistic-dark rounded-full flex items-center justify-center shadow-md">
              <div className="w-4 h-4 bg-artistic-green rounded-sm rotate-45 animate-pulse"></div>
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-black tracking-[0.25em] uppercase text-artistic-dark">
                  ATMO.INTELLIGENCE
                </span>
                <span className="inline-flex items-center text-[9px] font-black bg-artistic-dark text-artistic-green px-2 py-0.5 rounded-sm uppercase tracking-wider">
                  v1.0
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono tracking-wide mt-0.5">
                Dynamic forecasting & ambient recommendation engine
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Connection Status indicator */}
            <div className="flex items-center gap-2 bg-artistic-dark text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider">
              <span className="h-2 w-2 bg-artistic-green rounded-full animate-ping"></span>
              <span>LIVE FEED / OPEN-METEO API</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-medium">
              <Globe2 className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Static Output ready</span>
            </div>
          </div>
        </header>

        {/* Core Coordinator component */}
        <main>
          <Dashboard />
        </main>

        {/* Artistic Footer Metric Rail */}
        <footer className="h-auto md:h-16 border-t border-slate-200/80 pt-6 md:pt-0 px-2 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 font-sans">
          <div className="flex items-center gap-2 text-slate-500">
            <Cpu className="h-4 w-4 text-artistic-dark" />
            <span>PLATFORM STATUS: SECURE CLIENT-SIDE STATIC ENGINE</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-500">POWERED BY <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="text-artistic-dark hover:text-indigo-600 hover:underline">OPEN-METEO API</a></span>
            <span className="hidden md:inline text-slate-200">/</span>
            <span className="text-slate-500">CLOUDFLARE PAGES READY</span>
          </div>
        </footer>

      </div>
    </div>
  );
}

