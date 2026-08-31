import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import UserLogin from './pages/user-login';
import AdminLogin from './pages/admin-login';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
  };

  // Student Login route
  if (
    currentPath === '/user-login' ||
    currentPath === '/student-login' ||
    currentPath === '/users-login'
  ) {
    return <UserLogin onNavigate={navigate} />;
  }

  // Admin Login route
  if (currentPath === '/admin-login') {
    return <AdminLogin onNavigate={navigate} />;
  }

  // Authenticated Student Portal routes (Where Sidebar is displayed)
  if (
    currentPath === '/dashboard' ||
    currentPath === '/profile' ||
    currentPath === '/clearance' ||
    currentPath === '/documents' ||
    currentPath === '/notifications'
  ) {
    return <Dashboard activePath={currentPath} onNavigate={navigate} />;
  }

  // Public Home Page (No Sidebar)
  return <Home onNavigate={navigate} />;
}

export default App;
