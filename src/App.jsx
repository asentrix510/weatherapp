import { useState } from 'react'
import './App.css'
import Search from './Components/search/search'
import CurrentWeather from './Components/current-weather/current-weather'

import { WEATHER_API_URL, WEATHER_API_KEY } from './Components/api'

function App() {
  const [currentWeather, setcurrentWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [count, setCount] = useState(0)

  const handleOnSearchChange = (searchData) => {
    const [lat, lon] = searchData.value.split(" ");
    const CurrentWeatherFetch = fetch(`${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`);
    const forecastFetch = fetch(`${WEATHER_API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`);
    Promise.all([CurrentWeatherFetch, forecastFetch]).then(async (response) => {
      const weatherResponse = await response[0].json();
      const forecastResponse = await response[1].json();
      setcurrentWeather({ city: searchData.label, ...weatherResponse })
      setForecast({ city: searchData.label, ...forecastResponse })
    })
      .catch((err) => console.log(err));
  }
  console.log(currentWeather)
  console.log(forecast)

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#0a0f24] via-[#132a52] to-[#1e3a8a] flex flex-col items-center justify-start py-10 space-y-10 relative overflow-hidden">


      <div className="absolute inset-0 backdrop-blur-sm bg-white/5"></div>
      <div className="relative z-10 flex flex-col items-center space-y-10">
        <Search onSearchChange={handleOnSearchChange} />
       { currentWeather && <CurrentWeather data={currentWeather} />}
      </div>
    </div>
  )
}

export default App
