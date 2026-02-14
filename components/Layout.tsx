import React from 'react';
import { ViewState } from '../types';
import { 
  LayoutDashboard, 
  Store, 
  Zap, 
  Users, 
  PieChart,
  Settings,
  LogOut
} from 'lucide-react';
import { adManager } from '../services/AdManager';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext';
import { Toast } from './ui/Toast';

interface LayoutProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: ViewState; label: string; icon: any }[] = [
  { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
  { id: 'business', label: 'Biz', icon: Store },
  { id: 'upgrades', label: 'Upg', icon: Zap },
  { id: 'employees', label: 'Team', icon: Users },
  { id: 'finance', label: 'Fin', icon: PieChart },
  { id: 'settings', label: 'Set', icon: Settings },
];

export const Layout: React.FC<LayoutProps> = ({ currentView, onViewChange, children }) => {
  const { logout, user } = useAuth();
  const { notification } = useGame();

  React.useEffect(() => {
    adManager.init();
    adManager.showBanner('top-banner-ad');
  }, []);

  return (
    // h-[100dvh] ensures it fits exactly in the mobile viewport including address bar logic
    <div className="flex flex-col h-[100dvh] bg-gray-100 text-gray-900 font-sans overflow-hidden relative">
      {notification && (
        <Toast 
          message={notification.message} 
          type={notification.type} 
        />
      )}
      
      {/* Top Banner Ad Area - Centered for 320x50 Ad */}
      <div className="h-[50px] bg-gray-900 flex-shrink-0 z-40 w-full relative flex items-center justify-center">
        {/* Ad Container */}
        <div id="top-banner-ad" className="w-[320px] h-[50px] overflow-hidden"></div>
        
        {/* Logout Overlay (Tiny) - Absolute Top Right */}
        <div className="absolute right-2 top-2 z-50">
           <button onClick={logout} className="text-gray-500 hover:text-white p-1 bg-black/20 rounded-full">
             <LogOut size={14} />
           </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 pb-20 scroll-smooth w-full">
        <div className="max-w-md mx-auto h-full">
          {children}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="h-16 bg-white border-t border-gray-200 flex justify-around items-center px-1 fixed bottom-0 w-full z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] safe-area-pb">
        {NAV_ITEMS.map((item) => {
          const isActive = currentView === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-200 ${
                isActive ? 'text-blue-600 scale-105' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Icon size={isActive ? 22 : 18} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[9px] font-medium ${isActive ? 'opacity-100' : 'opacity-70'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};