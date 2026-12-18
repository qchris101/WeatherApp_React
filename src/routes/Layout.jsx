import getWeather from "../getWeather";
import { useState, useEffect } from "react";

export default function Layout() {
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState(null);
useEffect(() => {
  async function load() {
    try {
      const data = await getWeather("London");
      setWeather(data);
    } catch (err) {
      setError(err.message);
    }
  }
  load();
}, []);

// ...after the loading/error checks:
return (
  <div>
    <h2>{weather.location.name}, {weather.location.country}</h2>
    <p>{Math.round(weather.current.temp_f)}°F</p>
    <p>{weather.current.condition.text}</p>
    <img src={weather.current.condition.icon} alt={weather.current.condition.text} />
    <p>Humidity: {weather.current.humidity}%</p>
    <p>Wind: {Math.round(weather.current.wind_mph)} mph</p>
  </div>
);
}