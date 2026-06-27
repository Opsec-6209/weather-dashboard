import { useWeather } from "./hooks/useWeather"
import { getTheme } from "./utils/theme"
import SearchBar from "./components/SearchBar"
import CurrentWeather from "./components/CurrentWeather"
import ForecastRow from "./components/ForecastRow"
import { CloudSun } from "lucide-react"

export default function App() {
  const { weather, loading, error, notFound, searchedCity, search, retry } = useWeather()
  const condition = weather?.current?.condition || "Clear"
  const theme = getTheme(condition)

  return (
    <div className={`
      min-h-screen flex flex-col items-center justify-center gap-8 px-4 py-12
      bg-gradient-to-br transition-all duration-700 ease-in-out
      ${theme.gradient}
    `}>
      <SearchBar onSearch={search} loading={loading} theme={theme} />

      {error && (
        <div className="relative z-10 animate-[fadeIn_0.4s_ease-out]">
          <div className={`
            flex flex-col items-center gap-3 px-6 py-5 rounded-2xl
            backdrop-blur-xl border transition-all duration-500
            ${theme.cardBg} ${theme.cardBorder}
          `}>
            <p className={`font-medium ${theme.text}`}>{error}</p>
            <button
              onClick={retry}
              className={`
                px-5 py-2 rounded-xl border font-medium text-sm
                transition-all duration-300 hover:scale-105
                ${theme.glassBorder} ${theme.text}
              `}
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {loading && !weather && (
        <div className="flex flex-col items-center gap-6 relative z-10 animate-[fadeIn_0.4s_ease-out]">
          <div className={`
            w-24 h-24 rounded-2xl backdrop-blur-xl border
            animate-pulse transition-all duration-500
            ${theme.cardBg} ${theme.cardBorder}
          `} />
          <div className={`
            w-48 h-10 rounded-xl backdrop-blur-xl border
            animate-pulse transition-all duration-500
            ${theme.cardBg} ${theme.cardBorder}
          `} />
          <div className="flex gap-4">
            <div className={`
              w-20 h-16 rounded-xl backdrop-blur-xl border
              animate-pulse transition-all duration-500
              ${theme.cardBg} ${theme.cardBorder}
            `} />
            <div className={`
              w-20 h-16 rounded-xl backdrop-blur-xl border
              animate-pulse transition-all duration-500
              ${theme.cardBg} ${theme.cardBorder}
            `} />
          </div>
        </div>
      )}

      {weather && (
        <>
          <CurrentWeather data={weather} theme={theme} />
          <ForecastRow forecast={weather.forecast} theme={theme} />
        </>
      )}

      {!weather && !loading && !error && (
        <div className="flex flex-col items-center gap-4 relative z-10 animate-[fadeIn_0.6s_ease-out]">
          <CloudSun size={64} className={`opacity-40 transition-colors duration-500 ${theme.textDim}`} strokeWidth={1} />
          <p className={`text-lg font-medium transition-colors duration-500 ${theme.textDim}`}>
            Search for a city to get started
          </p>
        </div>
      )}

      {notFound && weather && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-[slideUp_0.4s_ease-out]">
          <div className={`
            px-5 py-3 rounded-xl backdrop-blur-xl border text-sm font-medium
            transition-all duration-500
            ${theme.cardBg} ${theme.cardBorder} ${theme.text}
          `}>
            "{searchedCity}" not found — showing {weather.city} instead
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translate(-50%, 20px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </div>
  )
}
