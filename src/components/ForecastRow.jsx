import ForecastCard from "./ForecastCard"

export default function ForecastRow({ forecast, theme }) {
  return (
    <div className="w-full max-w-2xl mx-auto relative z-10 animate-[fadeIn_0.8s_ease-out]">
      <h3 className={`text-sm font-semibold uppercase tracking-wider mb-4 text-center transition-colors duration-500 ${theme.textDim}`}>
        5-Day Forecast
      </h3>
      <div className="flex justify-center gap-3 flex-wrap">
        {forecast.map((day, i) => (
          <ForecastCard key={i} day={day} theme={theme} />
        ))}
      </div>
    </div>
  )
}
