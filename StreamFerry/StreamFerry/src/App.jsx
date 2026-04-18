import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { getCurrentUser } from "./api";

import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";
import Payments from "./pages/Payments";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getCurrentUser();
        setUser(res.data.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) return <div className="p-10"></div>;

  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ THIS FIXES WHITE PAGE */}
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login setUser={setUser} />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user}>
              <Dashboard user={user} setUser={setUser} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payments"
          element={
            <ProtectedRoute user={user}>
              <Payments />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}