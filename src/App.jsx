import React, { useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip, 
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  const API_KEY = "b0bcca286c8060d6dca0433b144931b3";

  const getWeather = async () => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeatherData({
        temperature: res.data.main.temp,
        humidity: res.data.main.humidity,
      });
    } catch (error) {
      alert("City not found!");
    }
  };

  const data = {
    labels: ["Temperature (°C)", "Humidity (%)"],
    datasets: [
      {
        label: city,
        data: weatherData
          ? [weatherData.temperature, weatherData.humidity]
          : [],
        backgroundColor: ["skyblue", "orange"],
      },
    ],
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>Weather Bar Chart</h1>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <button onClick={getWeather} style={{ padding: "10px" }}>
        Search
      </button>

      {weatherData && (
        <div style={{ width: "60%", margin: "30px auto" }}>
          <Bar data={data} />
        </div>
      )}
     
    </div>
  );
}

export default App;
