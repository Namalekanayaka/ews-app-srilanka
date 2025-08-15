// ==============================================================================
// src/UserSettingsPage.js
// Page for users to update their profile settings.
// ==============================================================================
import React, { useState, useEffect } from "react";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { Settings } from "lucide-react";

function UserSettingsPage({ userProfile, db, userId, appId }) {
  const [newLocation, setNewLocation] = useState(userProfile?.location || "");
  const [newRisks, setNewRisks] = useState(
    userProfile?.risk_preferences.join(", ") || ""
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (userProfile) {
      setNewLocation(userProfile.location);
      setNewRisks(userProfile.risk_preferences.join(", "));
    }
  }, [userProfile]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!db || !userId) {
      setMessage("Error: Not authenticated or database not available.");
      return;
    }

    const userProfileRef = doc(
      db,
      `/artifacts/${appId}/users/${userId}/profile/data`
    );
    const riskArray = newRisks
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s);

    try {
      await updateDoc(userProfileRef, {
        location: newLocation,
        risk_preferences: riskArray,
        last_updated: serverTimestamp(),
      });
      setMessage("Settings saved successfully!");
    } catch (error) {
      console.error("Failed to save settings:", error);
      setMessage("Failed to save settings. Please try again.");
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
      <div className="flex items-center space-x-4 mb-6 text-blue-600">
        <Settings size={36} />
        <h2 className="text-4xl font-extrabold">User Settings</h2>
      </div>
      <p className="text-gray-600 mb-6">
        Update your personal information and preferences here.
      </p>
      <form onSubmit={handleSave} className="space-y-6">
        <div>
          <label
            htmlFor="location"
            className="block text-sm font-medium text-gray-700"
          >
            Your Location
          </label>
          <input
            type="text"
            id="location"
            value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
        </div>
        <div>
          <label
            htmlFor="risks"
            className="block text-sm font-medium text-gray-700"
          >
            Risk Preferences (comma-separated)
          </label>
          <input
            type="text"
            id="risks"
            value={newRisks}
            onChange={(e) => setNewRisks(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          className="w-full py-3 px-6 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Save Settings
        </button>
      </form>
      {message && (
        <div className="mt-4 p-4 rounded-lg bg-green-100 text-green-700">
          {message}
        </div>
      )}
    </div>
  );
}

export default UserSettingsPage;
