import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import GenericPage from './components/GenericPage';
import AnalyticsPage from './components/AnalyticsPage';
import ReportsPage from './components/ReportsPage';
import TeamPage from './components/TeamPage';
import SettingsPage from './components/SettingsPage';
import AdminPage from './components/AdminPage';
import './components/GenericPage.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const handleLogin = (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ color: 'white', fontSize: '1.5rem', fontWeight: '600' }}>
          Loading...
        </div>
      </div>
    );
  }

  // Helper to create protected route
  const ProtectedRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" replace />;
  };

  // Common props for generic pages
  const commonProps = { onLogout: handleLogout };

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ?
              <Navigate to="/dashboard" replace /> :
              <Login onLogin={handleLogin} />
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />

        {/* Quick Action Routes */}
        <Route path="/team-absences" element={<ProtectedRoute><GenericPage title="Team Absences" color="#0a5f7f" {...commonProps} /></ProtectedRoute>} />
        <Route path="/delegate-workflows" element={<ProtectedRoute><GenericPage title="Delegate Workflows" color="#0a7f9e" {...commonProps} /></ProtectedRoute>} />
        <Route path="/manage-leave" element={<ProtectedRoute><GenericPage title="Manage Leave" color="#0a8fb5" {...commonProps} /></ProtectedRoute>} />
        <Route path="/pay-statement" element={<ProtectedRoute><GenericPage title="My Pay Statement" color="#0a9fc9" {...commonProps} /></ProtectedRoute>} />
        <Route path="/request-feedback" element={<ProtectedRoute><GenericPage title="Request Feedback" color="#0aafdd" {...commonProps} /></ProtectedRoute>} />
        <Route path="/give-feedback" element={<ProtectedRoute><GenericPage title="Give Feedback" color="#0abfed" {...commonProps} /></ProtectedRoute>} />
        <Route path="/create-activity" element={<ProtectedRoute><GenericPage title="Create Activity" color="#1ac9f7" {...commonProps} /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><GenericPage title="My Profile" color="#2ad3ff" {...commonProps} /></ProtectedRoute>} />
        <Route path="/org-chart" element={<ProtectedRoute><GenericPage title="Org Chart" color="#0a5f7f" {...commonProps} /></ProtectedRoute>} />
        <Route path="/timesheet" element={<ProtectedRoute><GenericPage title="My Time Sheet" color="#0a7f9e" {...commonProps} /></ProtectedRoute>} />
        <Route path="/pending-workflows" element={<ProtectedRoute><GenericPage title="Pending Workflows" color="#0a8fb5" {...commonProps} /></ProtectedRoute>} />
        <Route path="/objectives" element={<ProtectedRoute><GenericPage title="My Objectives" color="#0a9fc9" {...commonProps} /></ProtectedRoute>} />
        <Route path="/learning" element={<ProtectedRoute><GenericPage title="My Learning" color="#0aafdd" {...commonProps} /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><ReportsPage /></ProtectedRoute>} />
        <Route path="/reminders" element={<ProtectedRoute><GenericPage title="Reminders" color="#1ac9f7" {...commonProps} /></ProtectedRoute>} />
        <Route path="/favourites" element={<ProtectedRoute><GenericPage title="Favourites" color="#2ad3ff" {...commonProps} /></ProtectedRoute>} />

        {/* Sidebar Routes */}
        <Route path="/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
        <Route path="/team" element={<ProtectedRoute><TeamPage /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />

        <Route
          path="/"
          element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />}
        />
      </Routes>
    </Router>
  );
}

export default App;
