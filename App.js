import React, { useState } from 'react';
// Import หน้าจอต่างๆ ที่คุณสร้างไว้
import LoginScreen from './LoginScreen';
import AdminDashboardScreen from './AdminDashboardScreen';
import AdminUserScreen from './AdminUserScreen';
import AdminCourseScreen from './AdminCourseScreen';
import AdminBillingScreen from './AdminBillingScreen';
import AdminSettingsScreen from './AdminSettingsScreen';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState("DASHBOARD");
  const [loading, setLoading] = useState(false);

  // ฟังก์ชัน Login จำลอง
  const handleLogin = (sid, pw) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsLoggedIn(true);
    }, 1500);
  };

  if (!isLoggedIn) {
    return <LoginScreen loading={loading} onLogin={handleLogin} />;
  }

  // ส่วนการสลับหน้าจอ (Navigation Logic)
  switch (currentView) {
    case "DASHBOARD":
      return <AdminDashboardScreen setView={setCurrentView} />;
    case "USER":
      return <AdminUserScreen setView={setCurrentView} />;
    case "COURSE":
      return <AdminCourseScreen setView={setCurrentView} />;
    case "BILLING":
      return <AdminBillingScreen setView={setCurrentView} />;
    case "SETTINGS":
      return <AdminSettingsScreen setView={setCurrentView} />;
    default:
      return <AdminDashboardScreen setView={setCurrentView} />;
  }
}