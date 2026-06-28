import { ref } from 'vue'

export interface WeatherData {
  temperature: number
  weatherCode: number
  windSpeed: number
  humidity: number
  location: string
  mood: string
}

const weather = ref<WeatherData | null>(null)
const isLoading = ref(false)

function getMood(code: number): string {
  if (code <= 3) return 'sunny'
  if (code <= 48) return 'cloudy'
  if (code <= 67) return 'rainy'
  if (code <= 77) return 'snowy'
  if (code <= 82) return 'stormy'
  return 'foggy'
}

export function useWeather() {
  async function fetchWeather(lat: number, lon: number, locationName?: string) {
    isLoading.value = true
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
      const res = await fetch(url)
      const data = await res.json()
      const current = data?.current
      if (current) {
        weather.value = {
          temperature: current.temperature_2m,
          weatherCode: current.weather_code,
          windSpeed: current.wind_speed_10m,
          humidity: current.relative_humidity_2m,
          location: locationName || 'Unknown',
          mood: getMood(current.weather_code)
        }
      }
    } catch (e) {
      console.error('Weather fetch failed:', e)
    } finally {
      isLoading.value = false
    }
  }

  async function fetchByLocation() {
    if (!navigator.geolocation) return
    return new Promise<void>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchWeather(pos.coords.latitude, pos.coords.longitude, '当前位置').then(() => resolve())
        },
        () => {
          fetchWeather(31.2304, 121.4737, '上海').then(() => resolve())
        }
      )
    })
  }

  return {
    weather,
    isLoading,
    fetchWeather,
    fetchByLocation
  }
}
