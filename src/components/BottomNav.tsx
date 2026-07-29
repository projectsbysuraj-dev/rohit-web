import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, User, Send } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, viewMode, setViewMode, toggleTelegramModal, themeConfig } = useApp();

  const primaryColor = themeConfig?.primaryColor || '#0ea5e9';
  const gradientStyle = {
    background: `linear-gradient(to bottom, ${themeConfig?.gradientFrom || '#38bdf8'}, ${themeConfig?.gradientTo || '#0ea5e9'})`
  };

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 z-40 backdrop-blur-lg border-t border-slate-200/80 px-4 py-2 shadow-2xl"
      style={{ backgroundColor: themeConfig?.cardBgColor ? `${themeConfig.cardBgColor}f2` : 'rgba(255,255,255,0.95)' }}
    >
      <div className="flex items-center justify-around max-w-md mx-auto relative">
        {/* Item 1: Home */}
        <button
          onClick={() => {
            if (viewMode === 'admin') setViewMode('user');
            setActiveTab('home');
          }}
          className="flex flex-col items-center justify-center py-1 px-5 transition-all cursor-pointer"
          style={{ color: activeTab === 'home' ? primaryColor : '#64748b' }}
        >
          <Home className="w-7 h-7" style={{ color: activeTab === 'home' ? primaryColor : '#64748b' }} />
          <span className="text-sm mt-1 tracking-tight font-black">Home</span>
        </button>

        {/* Item 2: Center Floating Action (Telegram) */}
        <div className="relative -top-5">
          <button
            onClick={() => toggleTelegramModal(true)}
            className="w-14 h-14 rounded-full text-white flex items-center justify-center shadow-xl border-4 border-white hover:scale-110 active:scale-95 transition-all cursor-pointer"
            style={gradientStyle}
            aria-label="Telegram Community"
          >
            <Send className="w-7 h-7 text-white" />
          </button>
        </div>

        {/* Item 3: Profile */}
        <button
          onClick={() => {
            if (viewMode === 'admin') setViewMode('user');
            setActiveTab('profile');
          }}
          className="flex flex-col items-center justify-center py-1 px-5 transition-all cursor-pointer"
          style={{ color: activeTab === 'profile' ? primaryColor : '#64748b' }}
        >
          <User className="w-7 h-7" style={{ color: activeTab === 'profile' ? primaryColor : '#64748b' }} />
          <span className="text-sm mt-1 tracking-tight font-black">Profile</span>
        </button>
      </div>
    </nav>
  );
};

