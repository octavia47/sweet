import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Notes } from './pages/Notes';
import { Editor } from './pages/Editor';
import { Flashcards } from './pages/Flashcards';
import { Tasks } from './pages/Tasks';
import { Settings } from './pages/Settings';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { useAuth } from './context/AuthContext';

// Redirect to login if not authenticated
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="h-screen bg-[#0A0A0F] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );
  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

// Redirect to dashboard if already logged in
function GuestRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/dashboard" replace /> : <>{children}</>;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<GuestRoute><LandingPage /></GuestRoute>} />
        <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><SignupPage /></GuestRoute>} />

        {/* Protected app routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
        </Route>
        <Route path="/notes" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Notes />} />
        </Route>
        <Route path="/flashcards" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Flashcards />} />
        </Route>
        <Route path="/tasks" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Tasks />} />
        </Route>
        <Route path="/settings" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Settings />} />
        </Route>

        {/* Editor has its own full-screen layout */}
        <Route path="/notes/:id" element={<ProtectedRoute><Editor /></ProtectedRoute>} />

        {/* Catch-all: redirect logged-in users to dashboard, others to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
