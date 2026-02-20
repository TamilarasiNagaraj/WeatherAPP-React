import { useState } from "react";
import Loader from "./Loader";
import Error from "./Error";

const API_KEY = "f319bf7ef88f42d402f2ecd810b9ca55";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("Invalid City Name");

      const weatherData = await res.json();
      setData(weatherData);

    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
      />

      <button onClick={fetchWeather}>Search</button>

      {loading && <Loader />}
      {error && <Error message={error} />}

      {data && (
        <div className="card">
          <h2>{data.name}</h2>
          <p>🌡 Temperature: {data.main.temp} °C</p>
          <p>💧 Humidity: {data.main.humidity}%</p>
          <p>🌥 Condition: {data.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;