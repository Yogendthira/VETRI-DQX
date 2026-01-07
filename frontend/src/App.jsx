import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setIsAuthenticated(true);
        }
        setLoading(false);
    }, []);

    if (loading) {
        return null;
    }

    return (
        <Routes>
            {/* Splash/Landing Page */}
            <Route path="/" element={<Splash />} />

            {/* Auth Routes */}
            <Route
                path="/login"
                element={
                    isAuthenticated ? (
                        <Navigate to="/dashboard" replace />
                    ) : (
                        <Login setIsAuthenticated={setIsAuthenticated} />
                    )
                }
            />
            <Route
                path="/signup"
                element={
                    isAuthenticated ? (
                        <Navigate to="/dashboard" replace />
                    ) : (
                        <Signup setIsAuthenticated={setIsAuthenticated} />
                    )
                }
            />

            {/* Protected Routes */}
            <Route
                path="/dashboard"
                element={
                    isAuthenticated ? (
                        <Dashboard setIsAuthenticated={setIsAuthenticated} />
                    ) : (
                        <Navigate to="/login" replace />
                    )
                }
            />
            <Route
                path="/profile"
                element={
                    isAuthenticated ? (
                        <Profile />
                    ) : (
                        <Navigate to="/login" replace />
                    )
                }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;
