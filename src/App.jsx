import React, { useState } from 'react';
// Other imports here
import './App.css';

function App() {
  // Your state variables go here
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);

  const getWeatherData = async () => {
    // Check if the city input is empty before making an API call
    if (!city) {
        console.error("City name cannot be empty.");
        setWeatherData(null);
        return; // Exit the function
    }

    const apiKey = import.meta.env.VITE_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=imperial`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setWeatherData(data);
    } catch (error) {
        console.error("Error fetching weather data:", error);
        setWeatherData(null);
    }
};

  return (
    <div className="weather-container">
      <h1>Weather or Not</h1>
      <div className="search-box">
        <input
          type="text"
          className="search-bar"
          placeholder="Enter City Name"
          value={city}
          onChange={e => setCity(e.target.value)}
        />
        <button className="search-button" onClick={getWeatherData}>Search</button>
      </div>
      <div className="weather-results">
        {/* Weather information will be displayed here */}
        <div className="weather-results">
    {weatherData && (
        <div>
            <h2>{weatherData.name}</h2>
            <p>Temperature: {weatherData.main.temp}°F</p>
            <p>Condition: {weatherData.weather[0].description}</p>
            <p>Humidity: {weatherData.main.humidity}%</p>
            <p>Wind Speed: {weatherData.wind.speed} m/s</p>
        </div>
    )}
</div>
      </div>
    </div>
  );
}

export default App;
