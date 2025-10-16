import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import { Toaster } from '@/components/ui/sonner';
import '@/App.css';

// Pages
import LandingPage from '@/pages/Landing';
import AuthPage from '@/pages/Auth';
import DashboardPage from '@/pages/Dashboard';
import UploadPage from '@/pages/Upload';
import ITRViewerPage from '@/pages/ITRViewer';
import MarketplacePage from '@/pages/Marketplace';
import ChatPage from '@/pages/Chat';
import AccountantDashboard from '@/pages/AccountantDashboard';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const AuthContext = React.createContext(null);

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionToken, setSessionToken] = useState(null);

  useEffect(() => {
    checkAuth();
    
    // Check for Google OAuth session_id in URL fragment
    const hash = window.location.hash;
    if (hash.includes('session_id=')) {
      const sessionId = hash.split('session_id=')[1].split('&')[0];
      handleGoogleAuth(sessionId);
    }
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('session_token');
    if (token) {
      try {
        const response = await axios.get(`${API}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(response.data);
        setSessionToken(token);
      } catch (error) {
        localStorage.removeItem('session_token');
      }
    }
    setLoading(false);
  };

  const handleGoogleAuth = async (sessionId) => {
    try {
      const response = await axios.post(`${API}/auth/google-session`, {}, {
        headers: { 'X-Session-ID': sessionId }
      });
      
      const { session_token, user: userData } = response.data;
      localStorage.setItem('session_token', session_token);
      setSessionToken(session_token);
      setUser(userData);
      
      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
      window.location.href = '/dashboard';
    } catch (error) {
      console.error('Google auth failed:', error);
      window.location.href = '/auth';
    }
  };

  const login = async (email, password) => {
    const response = await axios.post(`${API}/auth/login`, { email, password });
    const { session_token, user: userData } = response.data;
    localStorage.setItem('session_token', session_token);
    setSessionToken(session_token);
    setUser(userData);
    return userData;
  };

  const signup = async (email, password, name, role = 'user') => {
    const response = await axios.post(`${API}/auth/signup`, { email, password, name, role });
    const { session_token, user: userData } = response.data;
    localStorage.setItem('session_token', session_token);
    setSessionToken(session_token);
    setUser(userData);
    return userData;
  };

  const logout = async () => {
    try {
      await axios.post(`${API}/auth/logout`, {}, {
        headers: { Authorization: `Bearer ${sessionToken}` }
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
    localStorage.removeItem('session_token');
    setUser(null);
    setSessionToken(null);
    window.location.href = '/';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, sessionToken }}>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
            <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <AuthPage />} />
            <Route
              path="/dashboard"
              element={user ? (user.role === 'accountant' ? <AccountantDashboard /> : <DashboardPage />) : <Navigate to="/auth" />}
            />
            <Route path="/upload" element={user ? <UploadPage /> : <Navigate to="/auth" />} />
            <Route path="/itr-viewer/:id" element={user ? <ITRViewerPage /> : <Navigate to="/auth" />} />
            <Route path="/marketplace" element={user ? <MarketplacePage /> : <Navigate to="/auth" />} />
            <Route path="/chat/:userId" element={user ? <ChatPage /> : <Navigate to="/auth" />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </div>
    </AuthContext.Provider>
  );
}

export default App;
