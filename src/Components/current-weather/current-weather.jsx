const CurrentWeather = ({data}) => {
  return (
    <div className="weather bg-gradient-to-br from-blue-500 via-sky-400 to-blue-600 text-white rounded-2xl shadow-lg p-6 w-80 mx-auto flex flex-col items-center justify-between mt-10">
      
      {/* Top Section */}
      <div className="top text-center mb-4">
        <p className="city text-2xl font-semibold tracking-wide">{data.city}</p>
        <p className="weather-description text-lg opacity-90">{data.weather[0].description}</p>
      </div>

      {/* Bottom Section */}
      <div className="bottom text-center w-full">
        <p className="temperature text-4xl font-bold mb-3">{data.main.temp}°C</p>

        {/* Details Box */}
        <div className="details bg-white/20 rounded-xl p-3 shadow-inner space-y-1">
          <div className="parameter-row flex justify-between text-sm">
            <span className="parameter-label font-medium">Feels like</span>
            <span className="parameter-value font-semibold">{data.main.feels_like}°C</span>
          </div>

          <div className="parameter-row flex justify-between text-sm">
            <span className="parameter-label font-medium">Wind</span>
            <span className="parameter-value font-semibold">{data.wind.speed} m/s</span>
          </div>

          <div className="parameter-row flex justify-between text-sm">
            <span className="parameter-label font-medium">Humidity</span>
            <span className="parameter-value font-semibold">{data.main.humidity}%</span>
          </div>

          <div className="parameter-row flex justify-between text-sm">
            <span className="parameter-label font-medium">Pressure</span>
            <span className="parameter-value font-semibold">{data.main.pressure} hPa</span>
          </div>
        </div>
      </div>

      {/* Weather Icon */}
      <img
        alt="weather"
        className="weather-icon w-24 h-24 drop-shadow-lg animate-pulse mt-5"
        src="icons/sun1.png"
      />
    </div>
  );
};

export default CurrentWeather;
