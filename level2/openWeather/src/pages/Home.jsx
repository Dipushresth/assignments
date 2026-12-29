import { useWeather } from "../context/WeatherContext";
import WeatherCard from "../components/WeatherCard";

function Home() {
  const { query, setQuery, unit, setUnit, weather, loading, error } =
    useWeather();

  return (
    <>
      <h1>Check the weather</h1>
      <div className="search">
        <input
          type="search"
          aria-label="City name"
          placeholder="Enter a city name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="metric">°C</option>
          <option value="imperial">°F</option>
        </select>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && weather && <WeatherCard data={weather} unit={unit} />}
    </>
  );
}

export default Home;
