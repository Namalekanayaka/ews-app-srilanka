// ==============================================================================
// src/ForecastChart.js
// Component to display the 7-day temperature forecast.
// ==============================================================================
import React, { useState, useEffect } from "react";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ForecastChart({ location }) {
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchForecastData = async () => {
      setLoading(true);
      setError(null);
      const latitude = 6.0535;
      const longitude = 80.221;
      const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`;

      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error("Failed to fetch forecast data");
        }
        const data = await response.json();
        const dailyData = data.daily.time.map((time, index) => ({
          date: new Date(time).toLocaleDateString("en-US", {
            weekday: "short",
          }),
          maxTemp: Math.round(data.daily.temperature_2m_max[index]),
          minTemp: Math.round(data.daily.temperature_2m_min[index]),
        }));
        setForecastData(dailyData);
      } catch (e) {
        console.error("Forecast API fetch error:", e);
        setError("Could not fetch forecast data.");
      } finally {
        setLoading(false);
      }
    };
    fetchForecastData();
  }, [location]);

  if (loading) {
    return (
      <div className="p-6 bg-white rounded-2xl shadow-lg animate-pulse">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          7-Day Temperature Forecast
        </h3>
        <div className="h-64 bg-gray-200 rounded-lg"></div>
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

  if (!forecastData) return null;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">
        7-Day Temperature Forecast
      </h3>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <RechartsBarChart
            data={forecastData}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis
              label={{ value: "°C", angle: -90, position: "insideLeft" }}
            />
            <Tooltip />
            <Bar dataKey="maxTemp" name="Max Temp" fill="#ef4444" />
            <Bar dataKey="minTemp" name="Min Temp" fill="#3b82f6" />
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ForecastChart;
