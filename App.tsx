import React, { useState, useEffect } from 'react';
import { GameProvider } from './context/GameContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { BusinessPanel } from './components/BusinessPanel';
import { UpgradesPanel } from './components/UpgradesPanel';
import { EmployeesPanel } from './components/EmployeesPanel';
import { FinancePanel } from './components/FinancePanel';
import { SettingsPanel } from './components/SettingsPanel';
import { LoginScreen } from './components/LoginScreen';
import { useGameLoop } from './hooks/useGameLoop';
import { ViewState } from './types';
import { App as CapacitorApp } from '@capacitor/app';

const AuthenticatedGame: React.FC = () => {
  const [view, setView] = useState<ViewState>('dashboard');
  
  // This hook requires GameContext, so it must be used inside a component wrapped by GameProvider
  useGameLoop(true);

  // Android Back Button Handling
  useEffect(() => {
    const backButtonListener = CapacitorApp.addListener('backButton', ({ canGoBack }) => {
      if (view !== 'dashboard') {
        setView('dashboard');
      } else {
        // If on dashboard, exit app
        CapacitorApp.exitApp();
      }
    });

    return () => {
      backButtonListener.then(handle => handle.remove()).catch(console.error);
    };
  }, [view]);

  const renderView = () => {
    switch (view) {
      case 'dashboard': return <Dashboard />;
      case 'business': return <BusinessPanel />;
      case 'upgrades': return <UpgradesPanel />;
      case 'employees': return <EmployeesPanel />;
      case 'finance': return <FinancePanel />;
      case 'settings': return <SettingsPanel />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout currentView={view} onViewChange={setView}>
      {renderView()}
    </Layout>
  );
};

const MainContent: React.FC = () => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-blue-600 text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  return (
    <GameProvider>
       <AuthenticatedGame />
    </GameProvider>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <MainContent />
    </AuthProvider>
  );
};

export default App;