// ==============================================================================
// src/DashboardPage.js
// The main dashboard page with weather info and warnings.
// ==============================================================================
import React from "react";
import { MapPin, Users, Eye, Bell, AlertTriangle, Info } from "lucide-react";
import { introContent } from "./Content";
import WeatherWidget from "./WeatherWidget";
import ForecastChart from "./ForecastChart";
import { Card, PillarPageContent } from "./Components";

function DashboardPage({ warnings, userProfile }) {
  return (
    <div className="space-y-8">
      <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-4xl font-extrabold mb-2">
          Welcome to the EWS Dashboard
        </h2>
        <p className="text-xl font-light">
          Your central hub for disaster risk information and alerts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <WeatherWidget location={userProfile?.location || "Galle, Sri Lanka"} />
        <ForecastChart location={userProfile?.location || "Galle, Sri Lanka"} />
      </div>

      {warnings.length > 0 && (
        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-red-500">
          <div className="flex items-center space-x-3 text-red-600 mb-4">
            <AlertTriangle size={24} />
            <h3 className="text-2xl font-bold">Latest Warnings</h3>
          </div>
          <ul className="space-y-4">
            {warnings.map((warning) => (
              <li
                key={warning.id}
                className="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg shadow-sm"
              >
                <h4 className="text-lg font-bold text-red-800">
                  {warning.hazard} Alert: {warning.title}
                </h4>
                <p className="text-sm text-gray-700 mt-1">
                  {warning.description}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Issued:{" "}
                  {warning.timestamp
                    ? new Date(
                        warning.timestamp.seconds * 1000
                      ).toLocaleString()
                    : "N/A"}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          title="Your Location"
          icon={MapPin}
          content={userProfile?.location || "Loading..."}
        />
        <Card
          title="Risk Preferences"
          icon={Eye}
          content={userProfile?.risk_preferences.join(", ") || "Loading..."}
        />
        <Card
          title="Collaborators"
          icon={Users}
          content="Your unique ID allows you to share data and collaborate with others."
        />
        <Card
          title="Public Warnings"
          icon={Bell}
          content={`${warnings.length} active warnings`}
        />
      </div>

      <PillarPageContent
        title="Early Warning Systems: The Four Pillars"
        icon={Info}
        content={introContent}
      />
    </div>
  );
}

export default DashboardPage;
