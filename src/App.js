// ==============================================================================
// src/App.js
// ==============================================================================

import React, { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, onAuthStateChanged } from "firebase/auth";
import {
  getFirestore,
  collection,
  onSnapshot,
  doc,
  setDoc,
  query,
  serverTimestamp,
} from "firebase/firestore";
import {
  Bell,
  BarChart,
  CloudLightning,
  Megaphone,
  CheckCircle2,
  Settings,
  User,
  Info,
} from "lucide-react";

import DashboardPage from "./DashboardPage";
import PillarPage from "./PillarPage";
import UserSettingsPage from "./UserSettingsPage";

// Safe access to global variables
const appId =
  typeof window !== "undefined" && window.__app_id
    ? window.__app_id
    : "default-app-id";
const firebaseConfig =
  typeof window !== "undefined" && window.__firebase_config
    ? JSON.parse(window.__firebase_config)
    : {};

function App() {
  const [db, setDb] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [warnings, setWarnings] = useState([]);
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    if (Object.keys(firebaseConfig).length === 0) {
      console.error("Firebase config is not available.");
      setIsLoading(false);
      return;
    }

    const app = initializeApp(firebaseConfig);
    const firestore = getFirestore(app);
    const firebaseAuth = getAuth(app);

    setDb(firestore);

    const unsubscribe = onAuthStateChanged(firebaseAuth, async (user) => {
      if (user) {
        setUserId(user.uid);
      } else {
        try {
          await signInAnonymously(firebaseAuth);
        } catch (error) {
          console.error("Anonymous sign-in failed:", error);
        }
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!db || !userId) return;

    const warningsRef = collection(
      db,
      `/artifacts/${appId}/public/data/warnings`
    );
    const q = query(warningsRef);

    const unsubscribeWarnings = onSnapshot(q, (snapshot) => {
      const newWarnings = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setWarnings(
        newWarnings.sort(
          (a, b) =>
            (b.timestamp?.toMillis?.() || 0) - (a.timestamp?.toMillis?.() || 0)
        )
      );
    });

    const userProfileRef = doc(
      db,
      `/artifacts/${appId}/users/${userId}/profile/data`
    );
    const unsubscribeProfile = onSnapshot(userProfileRef, (docSnap) => {
      if (docSnap.exists()) {
        setUserProfile(docSnap.data());
      } else {
        const newProfile = {
          risk_preferences: ["floods", "cyclones"],
          location: "Galle, Sri Lanka",
          last_updated: serverTimestamp(),
        };
        setDoc(userProfileRef, newProfile).catch(console.error);
        setUserProfile(newProfile);
      }
    });

    return () => {
      unsubscribeWarnings();
      unsubscribeProfile();
    };
  }, [db, userId]);

  const NavButton = ({ title, icon: Icon, page }) => (
    <button
      onClick={() => setCurrentPage(page)}
      className={`flex items-center space-x-2 p-3 w-full rounded-lg transition-colors ${
        currentPage === page
          ? "bg-blue-600 text-white"
          : "bg-gray-100 text-gray-800 hover:bg-gray-200"
      }`}
    >
      <Icon size={20} />
      <span>{title}</span>
    </button>
  );

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage warnings={warnings} userProfile={userProfile} />;
      case "risk_knowledge":
        return (
          <PillarPage
            title="Risk Knowledge"
            icon={BarChart}
            pillarKey="risk_knowledge"
          />
        );
      case "monitoring":
        return (
          <PillarPage
            title="Monitoring & Warning"
            icon={CloudLightning}
            pillarKey="monitoring"
          />
        );
      case "communication":
        return (
          <PillarPage
            title="Communication"
            icon={Megaphone}
            pillarKey="communication"
          />
        );
      case "preparedness":
        return (
          <PillarPage
            title="Preparedness"
            icon={CheckCircle2}
            pillarKey="preparedness"
          />
        );
      case "user_settings":
        return (
          <UserSettingsPage
            userProfile={userProfile}
            db={db}
            userId={userId}
            appId={appId}
          />
        );
      default:
        return <DashboardPage warnings={warnings} userProfile={userProfile} />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Initializing system...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      <aside className="w-64 bg-white p-6 shadow-lg flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-2 text-2xl font-bold mb-8 text-blue-600">
            <Bell size={28} />
            <h1>EWS Dashboard</h1>
          </div>
          <nav className="space-y-3">
            <NavButton title="Dashboard" icon={Info} page="dashboard" />
            <div className="font-semibold text-gray-500 mt-6 mb-2">
              EWS Pillars
            </div>
            <NavButton
              title="Risk Knowledge"
              icon={BarChart}
              page="risk_knowledge"
            />
            <NavButton
              title="Monitoring"
              icon={CloudLightning}
              page="monitoring"
            />
            <NavButton
              title="Communication"
              icon={Megaphone}
              page="communication"
            />
            <NavButton
              title="Preparedness"
              icon={CheckCircle2}
              page="preparedness"
            />
          </nav>
        </div>
        <div>
          <div className="text-sm text-gray-400 mb-4 break-all">
            <User size={16} className="inline-block mr-2" />
            User ID: {userId}
          </div>
          <NavButton title="Settings" icon={Settings} page="user_settings" />
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">{renderPage()}</div>
      </main>
    </div>
  );
}

export default App;
