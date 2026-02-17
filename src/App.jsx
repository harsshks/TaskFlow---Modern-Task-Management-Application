import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import TaskBoard from './components/TaskBoard';
import LandingPage from './components/LandingPage';
import AboutPage from './components/AboutPage';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import Footer from './components/Footer';
import { isLoggedIn } from './utils/storage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* About Page */}
        <Route path="/about" element={<AboutPage />} />

        {/* Login Page */}
        <Route
          path="/login"
          element={
            isLoggedIn() ? (
              <Navigate to="/board" replace />
            ) : (
              <div className="min-h-screen flex flex-col">
                <Login />
              </div>
            )
          }
        />

        {/* Task Board - Protected Route */}
        <Route
          path="/board"
          element={
            <ProtectedRoute>
              <TaskBoard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

