import { useISS } from './hooks/useISS';
import { useNews } from './hooks/useNews';
import { useTheme } from './context/ThemeContext';
import ISSMap from './components/ISSMap';
import ISSSpeedChart from './components/ISSSpeedChart';
import NewsSection from './components/NewsSection';
import AIAssistant from './components/AIAssistant';
import toast, { Toaster } from 'react-hot-toast';

function App() {
  const { theme, toggle } = useTheme();
  const {
    positions,
    currentPosition,
    speedHistory,
    astros,
    nearestPlace,
    totalTracked,
    lastUpdated,
    loading,
    error,
    autoRefresh,
    toggleAutoRefresh,
    manualRefresh
  } = useISS();

  const { rawArticles } = useNews();

  const currentSpeed = speedHistory.length > 0 ? speedHistory[speedHistory.length - 1].speed : null;

  const dashboardContext = {
    iss_position: currentPosition,
    iss_speed: currentSpeed,
    nearest_place: nearestPlace,
    mission_crew: astros?.people || [],
    last_updated: lastUpdated?.toISOString(),
    news_articles: rawArticles || [],
  };

  const handleToggleTheme = () => {
    toggle();
    toast.success(`Switched to ${theme === 'light' ? 'dark' : 'light'} mode.`);
  };

  return (
    <div className={`min-h-screen font-sans p-4 md:p-8 transition-colors duration-300 ${
      theme === 'light' ? 'bg-cream-100 text-navy-900' : 'bg-slate-950 text-cream-100'
    }`}>
      <Toaster position="top-right" />
      
      <div className="max-w-7xl mx-auto">
        {/* Main Header */}
        <header className="mb-8">
          <p className="text-[10px] font-bold uppercase tracking-widest text-coral-500 mb-1">Mission Control Dashboard</p>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className={`text-3xl font-extrabold tracking-tight ${theme === 'light' ? 'text-navy-900' : 'text-white'}`}>
              Real-Time ISS and News Intelligence
            </h1>
            <button 
              onClick={handleToggleTheme}
              className={`px-4 py-1.5 border rounded-full text-xs font-bold shadow-sm transition-all ${
                theme === 'light' 
                ? 'bg-white border-cream-400 text-navy-900 hover:bg-cream-50' 
                : 'bg-slate-900 border-slate-700 text-cream-100 hover:bg-slate-800'
              }`}
            >
              Switch to {theme === 'light' ? 'Dark' : 'Light'}
            </button>
          </div>
        </header>

        {/* Top Row: ISS Tracking & Speed Trend */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* ISS Live Tracking */}
          <div className={`lg:col-span-2 rounded-2xl p-5 shadow-sm border transition-all ${
            theme === 'light' ? 'bg-white border-cream-400' : 'bg-slate-900 border-slate-800'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-base font-black uppercase tracking-tight ${theme === 'light' ? 'text-navy-900' : 'text-blue-400'}`}>ISS Live Tracking</h2>
              <div className="flex items-center gap-2">
                <button 
                  onClick={manualRefresh}
                  disabled={loading}
                  className={`px-3 py-1 border rounded-lg text-[10px] font-bold uppercase transition-all disabled:opacity-50 ${
                    theme === 'light' ? 'bg-white border-coral-500 text-coral-500 hover:bg-coral-50' : 'bg-transparent border-coral-500 text-coral-500 hover:bg-coral-500/10'
                  }`}
                >
                  Refresh
                </button>
                <button 
                  onClick={toggleAutoRefresh}
                  className={`px-3 py-1 border rounded-lg text-[10px] font-bold uppercase transition-all ${
                    autoRefresh 
                    ? 'bg-coral-500 border-coral-500 text-white'
                    : (theme === 'light' ? 'bg-white border-slate-200 text-slate-400' : 'bg-slate-900 border-slate-800 text-slate-600')
                  }`}
                >
                  Auto: {autoRefresh ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              {[
                { label: 'Coordinates', value: (currentPosition?.latitude != null && currentPosition?.longitude != null) ? `${currentPosition.latitude.toFixed(2)}, ${currentPosition.longitude.toFixed(2)}` : '...' },
                { label: 'Velocity', value: currentSpeed != null ? `${currentSpeed.toFixed(0)} km/h` : '...' },
                { label: 'Nearest', value: nearestPlace || '...' },
                { label: 'Points', value: totalTracked || 0 }
              ].map((stat, idx) => (
                <div key={idx} className={`rounded-xl p-2.5 border transition-all ${
                  theme === 'light' ? 'bg-cream-50/50 border-cream-400/50' : 'bg-slate-950/50 border-slate-800'
                }`}>
                  <p className="text-[9px] font-bold text-blue-600 uppercase mb-0.5">{stat.label}</p>
                  <p className={`text-xs font-black truncate ${theme === 'light' ? 'text-navy-900' : 'text-white'}`}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <ISSMap 
              positions={positions} 
              loading={loading} 
              error={error} 
              nearestPlace={nearestPlace} 
              currentSpeed={currentSpeed}
              lastUpdated={lastUpdated}
              theme={theme}
            />
          </div>

          {/* ISS Speed Trend */}
          <div className={`rounded-2xl p-5 shadow-sm border transition-all flex flex-col ${
            theme === 'light' ? 'bg-white border-cream-400' : 'bg-slate-900 border-slate-800'
          }`}>
            <h2 className={`text-base font-black uppercase tracking-tight mb-4 ${theme === 'light' ? 'text-navy-900' : 'text-blue-400'}`}>ISS Speed Trend</h2>
            <div className="flex-1">
              <ISSSpeedChart speedHistory={speedHistory} theme={theme} />
            </div>
          </div>
        </div>

        {/* Bottom Row: News & Astronauts */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <NewsSection theme={theme} />
          </div>
          
          <div className="lg:col-span-1">
            <div className={`rounded-2xl p-5 shadow-sm border transition-all h-full ${
              theme === 'light' ? 'bg-white border-cream-400' : 'bg-slate-900 border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className={`text-base font-black uppercase tracking-tight ${theme === 'light' ? 'text-navy-900' : 'text-blue-400'}`}>Mission Crew</h2>
                <span className="bg-coral-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {astros.number}
                </span>
              </div>
              
              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar">
                {astros?.people?.length > 0 ? (
                  astros.people.map((person, i) => (
                    <div key={i} className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                      theme === 'light' ? 'bg-cream-50 border-cream-400/50' : 'bg-slate-950 border-slate-800'
                    }`}>
                      <div className="min-w-0">
                        <p className={`text-xs font-bold truncate ${theme === 'light' ? 'text-navy-900' : 'text-white'}`}>{person.name}</p>
                        <p className="text-[9px] font-bold text-slate-500 uppercase">{person.craft}</p>
                      </div>
                      <div className={`w-7 h-7 flex-shrink-0 rounded-full flex items-center justify-center text-sm shadow-sm border ${
                        theme === 'light' ? 'bg-white border-cream-400' : 'bg-slate-800 border-slate-700'
                      }`}>
                        🚀
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-10 text-slate-500 italic text-xs">
                    Connecting to mission data...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Assistant Floating UI */}
      <AIAssistant context={dashboardContext} theme={theme} />
    </div>
  );
}

export default App;
