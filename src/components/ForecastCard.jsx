import WeatherIcon from "./WeatherIcon"

export default function ForecastCard({ day, theme }) {
  return (
    <div className={`
      flex flex-col items-center gap-2 px-4 py-4 rounded-2xl min-w-[90px]
      backdrop-blur-xl border transition-all duration-500
      hover:scale-105 hover:shadow-lg
      ${theme.cardBg} ${theme.cardBorder}
    `}>
      <span className={`text-xs font-semibold uppercase tracking-wider transition-colors duration-500 ${theme.textDim}`}>
        {day.day}
      </span>
      <WeatherIcon condition={day.condition} size={28} className={theme.accent} />
      <div className="flex gap-2 text-sm font-medium">
        <span className={`transition-colors duration-500 ${theme.text}`}>{day.tempHigh}°</span>
        <span className={`transition-colors duration-500 opacity-50 ${theme.text}`}>{day.tempLow}°</span>
      </div>
    </div>
  )
}
