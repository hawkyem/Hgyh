import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import MainLayout from './components/MainLayout';
import AdminDashboard from './components/AdminDashboard';
import LoginPage from './components/LoginPage';

function App() {
  const [loading, setLoading] = useState(true);
  const [currentSection, setCurrentSection] = useState('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('adminSession'));

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  if (isAdmin) {
    if (!isLoggedIn) {
      return <LoginPage onLoginSuccess={() => { setIsLoggedIn(true); setIsAdmin(true); }} />;
    }
    return <AdminDashboard onExit={() => { setIsAdmin(false); setIsLoggedIn(false); localStorage.removeItem('adminSession'); }} />;
  }

  return (
    <MainLayout
      currentSection={currentSection}
      setCurrentSection={setCurrentSection}
      onAdminClick={() => setIsAdmin(true)}
    />
  );
}

export default App;
