import WeatherIcon from "./WeatherIcon"
import { Droplets, Wind } from "lucide-react"

export default function CurrentWeather({ data, theme }) {
  const { current, city, country } = data

  return (
    <div className="text-center relative z-10 animate-[fadeIn_0.6s_ease-out]">
      <h2 className={`text-lg font-medium mb-1 tracking-wide transition-colors duration-500 ${theme.textDim}`}>
        {city}, {country}
      </h2>
      <div className="flex items-center justify-center gap-2 my-6">
        <WeatherIcon condition={current.condition} size={72} className={theme.accent} />
      </div>
      <div className={`text-[8rem] font-extrabold leading-none tracking-tighter transition-colors duration-500 ${theme.text}`}
        style={{ letterSpacing: "-0.04em" }}>
        {current.temp}°
      </div>
      <p className={`text-xl font-medium mt-2 mb-8 transition-colors duration-500 ${theme.textDim}`}>
        {current.condition}
      </p>
      <div className="flex justify-center gap-8">
        <div className={`
          flex items-center gap-2 px-5 py-3 rounded-xl
          backdrop-blur-xl border transition-all duration-500
          ${theme.cardBg} ${theme.cardBorder}
        `}>
          <Droplets size={18} className={theme.accent} />
          <span className={`font-medium transition-colors duration-500 ${theme.text}`}>
            {current.humidity}%
          </span>
          <span className={`text-sm transition-colors duration-500 ${theme.textDim}`}>Humidity</span>
        </div>
        <div className={`
          flex items-center gap-2 px-5 py-3 rounded-xl
          backdrop-blur-xl border transition-all duration-500
          ${theme.cardBg} ${theme.cardBorder}
        `}>
          <Wind size={18} className={theme.accent} />
          <span className={`font-medium transition-colors duration-500 ${theme.text}`}>
            {current.windSpeed}
          </span>
          <span className={`text-sm transition-colors duration-500 ${theme.textDim}`}>km/h</span>
        </div>
      </div>
    </div>
  )
}
