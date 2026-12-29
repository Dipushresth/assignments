function WeatherCard({ data, unit }) {
  const degree = unit === "metric" ? "°C" : "°F";
  const speed = unit === "metric" ? "m/s" : "mph";
  const { main, wind, sys, weather, name } = data;
  console.log(data);

  return (
    <section className="card">
      <h2>
        {name}, {sys.country}
      </h2>
      <div className="center">
        <img
          src={`https://openweathermap.org/img/wn/${weather[0].icon}.png`}
          alt={weather[0].description}
        />
        <span className="temp">
          {Math.round(main.temp)}
          {degree}
        </span>
        <span>{weather[0].description}</span>
      </div>

      <div>
        <span>Humidity</span>
        <span>{main.humidity}%</span>
        <br />
        <span>Wind</span>
        <span>
          {wind.speed} {speed}
        </span>
        <br />
        <span>Pressure</span>
        <span>{main.pressure} hPa</span>
      </div>
    </section>
  );
}

export default WeatherCard;
