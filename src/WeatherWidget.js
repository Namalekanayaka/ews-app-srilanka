// ==============================================================================
// src/WeatherWidget.js
// Component to display current weather.
// ==============================================================================
import React, { useState, useEffect } from "react";
import {
  CloudLightning,
  Sun,
  Cloud,
  Droplets,
  Wind,
  Sunrise,
  Sunset,
} from "lucide-react";

function WeatherWidget({ location }) {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeatherData = async () => {
      setLoading(true);
      setError(null);
      // NOTE: For this demo, we're using static coordinates for Galle, Sri Lanka.
      const latitude = 6.0535;
      const longitude = 80.221;
      const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=7`;

      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error("Failed to fetch weather data");
        }
        const data = await response.json();
        setWeatherData(data);
      } catch (e) {
        console.error("Weather API fetch error:", e);
        setError("Could not fetch weather data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchWeatherData();
  }, [location]);

  if (loading) {
    return (
      <div className="p-6 bg-white rounded-2xl shadow-lg animate-pulse">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          Current Weather
        </h3>
        <div className="h-24 bg-gray-200 rounded-lg"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 text-red-700 rounded-2xl shadow-lg">
        <p>{error}</p>
      </div>
    );
  }

  if (!weatherData || !weatherData.current) return null;

  const current = weatherData.current;
  const currentTemp = Math.round(current.temperature_2m);
  const apparentTemp = Math.round(current.apparent_temperature);
  const humidity = current.relative_humidity_2m;
  const windSpeed = Math.round(current.wind_speed_10m);
  const weatherCode = weatherData.daily.weather_code[0];

  const getWeatherIcon = (code) => {
    if (code >= 0 && code <= 1)
      return <Sun size={36} className="text-yellow-400" />;
    if (code >= 2 && code <= 3)
      return <Cloud size={36} className="text-gray-400" />;
    if (code >= 51 && code <= 65)
      return <Droplets size={36} className="text-blue-500" />;
    if (code >= 95 && code <= 99)
      return <CloudLightning size={36} className="text-indigo-500" />;
    return <Cloud size={36} className="text-gray-400" />;
  };

  const getSunriseTime = (index) => {
    if (
      !weatherData.daily ||
      !weatherData.daily.sunrise ||
      !weatherData.daily.sunrise[index]
    )
      return null;
    const date = new Date(weatherData.daily.sunrise[index]);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const getSunsetTime = (index) => {
    if (
      !weatherData.daily ||
      !weatherData.daily.sunset ||
      !weatherData.daily.sunset[index]
    )
      return null;
    const date = new Date(weatherData.daily.sunset[index]);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">
        Current Weather in {location}
      </h3>
      <div className="flex items-center space-x-6">
        <div className="flex-shrink-0">{getWeatherIcon(weatherCode)}</div>
        <div className="flex-grow">
          <p className="text-5xl font-bold text-gray-900">{currentTemp}°C</p>
          <p className="text-sm text-gray-500">Feels like {apparentTemp}°C</p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-gray-600">
          <div className="flex items-center space-x-2">
            <Droplets size={16} />
            <span>Humidity: {humidity}%</span>
          </div>
          <div className="flex items-center space-x-2">
            <Wind size={16} />
            <span>Wind: {windSpeed} km/h</span>
          </div>
          <div className="flex items-center space-x-2">
            <Sunrise size={16} />
            <span>Sunrise: {getSunriseTime(0)}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Sunset size={16} />
            <span>Sunset: {getSunsetTime(0)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherWidget;
