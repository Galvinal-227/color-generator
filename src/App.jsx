import React, { useEffect } from 'react';
import { useDesignStore } from './store/useDesignStore';
import { AuthProvider, useAuth } from './context/AuthContext';
import TopBar from './components/layout/TopBar';
import Sidebar from './components/layout/Sidebar';
import Workspace from './components/layout/Workspace';
import CommandPalette from './components/layout/CommandPalette';
import ExportModal from './components/layout/ExportModal';
import OnboardingModal from './components/layout/OnboardingModal';
import Toast from './components/ui/Toast';
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { Loader2 } from 'lucide-react';

function AppContent() {
  const { theme, commandPaletteOpen, exportModalOpen, onboardingComplete, toast } = useDesignStore();
  const { loading: authLoading, authPage } = useAuth();
  
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  
  useKeyboardShortcuts();

  if (authLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white dark:bg-gray-950">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={32} className="animate-spin text-gray-400" />
          <span className="text-sm text-gray-500">Loading GWD...</span>
        </div>
      </div>
    );
  }

  if (authPage === 'login') {
    return <LoginPage />;
  }
  if (authPage === 'register') {
    return <RegisterPage />;
  }
  
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <Workspace />
      </div>
      {commandPaletteOpen && <CommandPalette />}
      {exportModalOpen && <ExportModal />}
      {!onboardingComplete && <OnboardingModal />}
      {toast && <Toast message={toast} />}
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