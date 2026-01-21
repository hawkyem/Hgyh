import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import MainLayout from './components/MainLayout';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [loading, setLoading] = useState(true);
  const [currentSection, setCurrentSection] = useState('home');
  const [isAdmin, setIsAdmin] = useState(false);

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
    return <AdminDashboard onExit={() => setIsAdmin(false)} />;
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
