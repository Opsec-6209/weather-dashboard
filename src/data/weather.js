function randomInRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

const conditions = [
  "Clear", "Partly Cloudy", "Cloudy", "Rain", "Heavy Rain",
  "Thunderstorm", "Snow", "Fog", "Drizzle",
]

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

function generateForecast(baseTemp, baseCondition, humidity, windSpeed) {
  const today = new Date()
  const forecast = []
  for (let i = 1; i <= 5; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() + i)
    const dayVariance = randomInRange(-5, 5)
    const cond = Math.random() > 0.6
      ? pick(conditions.filter(c => c !== baseCondition))
      : baseCondition
    forecast.push({
      day: dayNames[d.getDay()],
      tempHigh: baseTemp + dayVariance + randomInRange(0, 3),
      tempLow: baseTemp + dayVariance - randomInRange(3, 8),
      condition: cond,
      humidity: randomInRange(humidity - 10, humidity + 10),
      windSpeed: randomInRange(windSpeed - 5, windSpeed + 8),
    })
  }
  return forecast
}

const presetCities = {
  Berlin:    { country: "DE", baseTemp: 18, condition: "Cloudy",   humidity: 65, windSpeed: 14 },
  London:    { country: "GB", baseTemp: 15, condition: "Rain",     humidity: 78, windSpeed: 18 },
  "New York":{ country: "US", baseTemp: 25, condition: "Partly Cloudy", humidity: 55, windSpeed: 12 },
  Tokyo:     { country: "JP", baseTemp: 28, condition: "Clear",    humidity: 60, windSpeed: 8 },
  Sydney:    { country: "AU", baseTemp: 30, condition: "Clear",    humidity: 45, windSpeed: 15 },
  Dubai:     { country: "AE", baseTemp: 38, condition: "Clear",    humidity: 30, windSpeed: 10 },
  Moscow:    { country: "RU", baseTemp: -2, condition: "Snow",     humidity: 80, windSpeed: 20 },
  "Rio de Janeiro": { country: "BR", baseTemp: 32, condition: "Partly Cloudy", humidity: 70, windSpeed: 11 },
  Cairo:     { country: "EG", baseTemp: 35, condition: "Clear",    humidity: 25, windSpeed: 16 },
  Bangkok:   { country: "TH", baseTemp: 33, condition: "Thunderstorm", humidity: 85, windSpeed: 9 },
  Paris:     { country: "FR", baseTemp: 20, condition: "Drizzle",  humidity: 68, windSpeed: 13 },
  Toronto:   { country: "CA", baseTemp: 10, condition: "Fog",      humidity: 72, windSpeed: 17 },
}

export function fetchWeatherForCity(city) {
  const key = city.trim()
  const preset = presetCities[key]
  if (!preset) {
    const cities = Object.keys(presetCities)
    const fallback = cities[Math.floor(Math.random() * cities.length)]
    const p = presetCities[fallback]
    const variance = randomInRange(-6, 6)
    const temp = Math.round(p.baseTemp + variance)
    const condition = pick(conditions)
    return {
      city: fallback,
      country: p.country,
      notFound: true,
      searchedCity: key,
      current: {
        temp,
        condition,
        humidity: randomInRange(30, 90),
        windSpeed: randomInRange(5, 25),
      },
      forecast: generateForecast(temp, condition, randomInRange(30, 90), randomInRange(5, 25)),
    }
  }
  const variance = randomInRange(-4, 4)
  const temp = Math.round(preset.baseTemp + variance)
  const condition = Math.random() > 0.7
    ? pick(conditions.filter(c => c !== preset.condition))
    : preset.condition
  const humidity = randomInRange(
    Math.max(20, preset.humidity - 10),
    Math.min(95, preset.humidity + 10)
  )
  const windSpeed = Math.max(0, randomInRange(preset.windSpeed - 5, preset.windSpeed + 8))
  return {
    city: key,
    country: preset.country,
    notFound: false,
    current: { temp, condition, humidity, windSpeed },
    forecast: generateForecast(temp, condition, humidity, windSpeed),
  }
}
