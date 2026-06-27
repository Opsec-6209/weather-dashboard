import { Sun, CloudSun, Cloud, CloudRain, CloudRainWind, CloudLightning, CloudSnow, CloudFog, CloudDrizzle } from "lucide-react"

const iconMap = {
  Clear: Sun,
  "Partly Cloudy": CloudSun,
  Cloudy: Cloud,
  Rain: CloudRain,
  "Heavy Rain": CloudRainWind,
  Thunderstorm: CloudLightning,
  Snow: CloudSnow,
  Fog: CloudFog,
  Drizzle: CloudDrizzle,
}

export default function WeatherIcon({ condition, size = 64, className = "" }) {
  const Icon = iconMap[condition] || Sun
  return <Icon size={size} className={`flex-shrink-0 ${className}`} strokeWidth={1.5} />
}
