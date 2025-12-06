import React, { useEffect, useState } from 'react';
import { fetchWeatherForShanghai } from './services/geminiService';
import { WeatherData } from './types';
import FrogScene from './components/FrogScene';

const WindIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>
);

const HumidityIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
);

const WeatherIcon: React.FC<{ condition: string; className?: string }> = ({ condition, className = "w-6 h-6" }) => {
  const c = condition.toLowerCase();
  if (c.includes('rain') || c.includes('drizzle')) {
    return <svg className={`text-blue-400 ${className}`} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7zM9 20h6v2H9z"/></svg>;
  }
  if (c.includes('snow')) {
    return <svg className={`text-blue-200 ${className}`} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14 4H10L12 2M12 22L10 20H14L12 22M2 12L4 10V14L2 12M22 12L20 14V10L22 12M17 17L15.5 15.5L18.5 15.5L17 17M7 7L8.5 8.5L5.5 8.5L7 7"/></svg>;
  }
  if (c.includes('cloud') || c.includes('overcast') || c.includes('yin')) {
    return <svg className={`text-gray-400 ${className}`} viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/></svg>;
  }
  if (c.includes('fog') || c.includes('haze') || c.includes('mist')) {
    return <svg className={`text-slate-400 ${className}`} viewBox="0 0 24 24" fill="currentColor"><path d="M3 8h18M3 12h18M3 16h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
  }
  // Default Sunny/Clear
  return <svg className={`text-yellow-400 ${className}`} viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>;
};

const App: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState<string>('');

  const loadWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherForShanghai();
      setWeather(data);
    } catch (err) {
      setError("Sync failed with weather.com.cn");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather();
    const date = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'short', day: 'numeric' };
    setCurrentDate(date.toLocaleDateString('en-US', options));
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex justify-center font-sans text-slate-800">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative flex flex-col">
        
        {/* Header */}
        <div className="px-6 pt-8 pb-4 flex justify-between items-start">
          <div>
             <h1 className="text-3xl font-normal text-slate-800 tracking-tight">Shanghai</h1>
             <p className="text-sm text-slate-500 mt-1">{currentDate}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded-md font-bold uppercase tracking-wider">
               weather.com.cn
            </span>
            <button 
              onClick={loadWeather}
              disabled={loading}
              className={`p-2 rounded-full hover:bg-slate-100 transition-all ${loading ? 'animate-spin' : ''}`}
            >
              <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          
          {/* Hero Card */}
          <div className="px-4 mb-2">
             <div className="relative">
               {loading && !weather ? (
                 <div className="w-full h-80 rounded-[2rem] bg-slate-100 animate-pulse flex flex-col items-center justify-center text-slate-400">
                    <svg className="w-10 h-10 mb-3 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                    <span className="font-medium">Syncing data...</span>
                 </div>
               ) : error ? (
                  <div className="w-full h-80 rounded-[2rem] bg-red-50 flex flex-col items-center justify-center p-6 text-center">
                    <span className="text-red-500 font-bold mb-2">Connection Error</span>
                    <p className="text-sm text-red-400 mb-4">{error}</p>
                    <button onClick={loadWeather} className="px-6 py-2 bg-white text-red-500 rounded-full shadow-sm text-sm font-bold">Retry</button>
                  </div>
               ) : (
                  <>
                    <FrogScene condition={weather?.current.condition || 'Sunny'} />
                    {/* Floating Temp Overlay */}
                    <div className="absolute top-6 left-6 text-white drop-shadow-md">
                       <div className="text-7xl font-bold tracking-tighter">
                         {Math.round(weather!.current.temp)}°
                       </div>
                       <div className="text-xl font-medium mt-1 opacity-90 capitalize">
                         {weather!.current.condition}
                       </div>
                    </div>
                  </>
               )}
             </div>
          </div>

          {/* Details Grid */}
          {weather && !loading && (
            <div className="px-4 mt-6">
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-2">
                     <div className="text-slate-400"><WindIcon /></div>
                     <span className="text-slate-800 font-semibold">{weather.current.wind}</span>
                     <span className="text-xs text-slate-400">Wind</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-2">
                     <div className="text-blue-400"><HumidityIcon /></div>
                     <span className="text-slate-800 font-semibold">{weather.current.humidity}</span>
                     <span className="text-xs text-slate-400">Humidity</span>
                  </div>
               </div>
               
               <div className="mt-6">
                  <p className="text-slate-600 text-sm leading-relaxed bg-blue-50/50 p-4 rounded-2xl border border-blue-50">
                    {weather.current.description}
                  </p>
               </div>
            </div>
          )}
          
          {/* Hourly Forecast */}
          {weather?.hourly && weather.hourly.length > 0 && !loading && (
            <div className="pl-6 mt-8">
               <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Hourly Forecast</h3>
               <div className="flex overflow-x-auto no-scrollbar gap-8 pb-4 pr-6">
                  {weather.hourly.map((hour, idx) => (
                     <div key={idx} className="flex flex-col items-center flex-shrink-0 space-y-3">
                        <span className="text-xs text-slate-500 font-medium whitespace-nowrap">{hour.time}</span>
                        <WeatherIcon condition={hour.condition} className="w-6 h-6" />
                        <span className="text-lg font-bold text-slate-800">{Math.round(hour.temp)}°</span>
                     </div>
                  ))}
               </div>
            </div>
          )}

          {/* Daily Forecast List */}
          {weather && !loading && (
            <div className="px-6 mt-6 pb-10">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">7-Day Forecast</h3>
              <div className="space-y-6">
                 {weather.forecast.map((day, idx) => (
                   <div key={idx} className="flex items-center justify-between group">
                      <div className="w-16 font-medium text-slate-800">{day.day}</div>
                      
                      <div className="flex-1 flex items-center gap-3">
                         <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden relative">
                            {/* Simple visual bar representing temp range */}
                            <div 
                              className="absolute h-full bg-gradient-to-r from-blue-300 to-yellow-300 rounded-full opacity-70"
                              style={{
                                left: '20%',
                                right: '20%'
                              }}
                            ></div>
                         </div>
                         <div className="w-8 flex justify-center">
                            <WeatherIcon condition={day.condition} className="w-5 h-5" />
                         </div>
                      </div>
                      
                      <div className="flex gap-4 items-center w-20 justify-end">
                         <span className="font-medium text-slate-800">{Math.round(day.tempHigh)}°</span>
                         <span className="font-medium text-slate-400 text-sm">{Math.round(day.tempLow)}°</span>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;