import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './AuthContext';
import { loginWithGoogle, logout } from './firebase';
import Home from './pages/Home';
import Community from './pages/Community';
import Metrics from './pages/Metrics';
import Profile from './pages/Profile';
import Login from './pages/Login';
import TopBar from './components/TopBar';
import BottomBar from './components/BottomBar';

function AppContent() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<'home' | 'community' | 'metrics' | 'profile'>('home');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="animate-spin text-primary">
          <span className="material-symbols-outlined text-4xl">refresh</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={loginWithGoogle} />;
  }

  return (
    <div className="min-h-screen pb-24">
      <TopBar user={user} />
      
      <main className="max-w-xl mx-auto px-5 pt-20">
        {activeTab === 'home' && <Home />}
        {activeTab === 'community' && <Community />}
        {activeTab === 'metrics' && <Metrics />}
        {activeTab === 'profile' && <Profile user={user} onLogout={logout} />}
      </main>

      <BottomBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
