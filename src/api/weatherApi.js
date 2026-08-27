import axios from 'axios'

const weatherApi = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  timeout: 10000,
})

export function getCurrentWeather(city) {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY
  if (!apiKey) {
    throw new Error('VITE_OPENWEATHER_API_KEY가 설정되지 않았습니다.')
  }

  return weatherApi.get('/weather', {
    params: {
      q: city,
      appid: apiKey,
      units: 'metric',
      lang: 'kr',
    },
  })
}
