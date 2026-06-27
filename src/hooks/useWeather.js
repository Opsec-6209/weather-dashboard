import { useState, useCallback, useRef } from "react"
import { fetchWeatherForCity } from "../data/weather"

export function useWeather() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [searchedCity, setSearchedCity] = useState("")
  const timerRef = useRef(null)
  const lastCityRef = useRef("")

  const search = useCallback((city) => {
    const trimmed = city.trim()
    if (!trimmed || trimmed === lastCityRef.current) return

    if (timerRef.current) clearTimeout(timerRef.current)

    setLoading(true)
    setError(null)
    setNotFound(false)
    lastCityRef.current = trimmed

    timerRef.current = setTimeout(() => {
      try {
        const data = fetchWeatherForCity(trimmed)
        setWeather(data)
        setNotFound(!!data.notFound)
        if (data.notFound) {
          setSearchedCity(data.searchedCity)
        }
      } catch (e) {
        setError("Failed to fetch weather data. Please try again.")
      } finally {
        setLoading(false)
      }
    }, 800)
  }, [])

  const retry = useCallback(() => {
    const city = weather ? weather.city : lastCityRef.current
    if (city) {
      setError(null)
      search(city)
    }
  }, [weather, search])

  return { weather, loading, error, notFound, searchedCity, search, retry }
}
