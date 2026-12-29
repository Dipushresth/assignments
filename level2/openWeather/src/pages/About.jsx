import { useWeather } from "../context/WeatherContext";

function About() {
  const { weather } = useWeather();

  return (
    <>
      <h1>About</h1>
      <p>This app shows the current weather for any city.</p>
      {weather && <p>last searched city: {weather.name}</p>}
    </>
  );
}

export default About;
