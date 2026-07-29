import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { LoginScreen } from './components/LoginScreen';
import { TelegramModal } from './components/TelegramModal';
import { SearchBar } from './components/SearchBar';
import { CategorySection } from './components/CategorySection';
import { ClaimBottomSheet } from './components/ClaimBottomSheet';
import { BottomNav } from './components/BottomNav';
import { AppCard } from './components/AppCard';
import { TopActionBar } from './components/TopActionBar';
import { AdminSecretModal } from './components/AdminSecretModal';
import { cleanImageUrl, FALLBACK_APP_LOGO } from './utils/imageUtils';

// Admin imports
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminAppsManager } from './components/admin/AdminAppsManager';
import { AdminTelegramManager } from './components/admin/AdminTelegramManager';
import { AdminSettings } from './components/admin/AdminSettings';
import { AdminUserManagement } from './components/admin/AdminUserManagement';

import { Sparkles, Send, Shield, Gift, Zap, TrendingUp, Award, Clock, ArrowRight, ArrowLeft, CheckCircle2, Search, Share2, Copy, Check, Users, Wallet, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

function AppContent() {
  const { 
    isLoggedIn, 
    viewMode, 
    setViewMode,
    activeTab, 
    setActiveTab, 
    apps, 
    searchQuery, 
    selectedCategory,
    toggleTelegramModal,
    currentUser,
    activities,
    isLoadingFirebase,
    themeConfig
  } = useApp();

  const [adminTab, setAdminTab] = useState('dashboard');
  const [selectedTier, setSelectedTier] = useState<'normal' | 'vip'>('normal');
  const [copiedLink, setCopiedLink] = useState(false);

  // Apply CSS custom properties dynamically based on Admin themeConfig
  React.useEffect(() => {
    document.title = "Rohit Tricks";
    if (themeConfig) {
      document.documentElement.style.setProperty('--site-bg', themeConfig.bgColor || '#f1f5f9');
      document.documentElement.style.setProperty('--primary-color', themeConfig.primaryColor || '#0ea5e9');
      document.documentElement.style.setProperty('--gradient-from', themeConfig.gradientFrom || '#38bdf8');
      document.documentElement.style.setProperty('--gradient-to', themeConfig.gradientTo || '#0ea5e9');
    }
  }, [themeConfig]);

  const referLink = `https://wssiwwtyre2026.live/register?ref=${currentUser?.id || 'rohit123'}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // If not logged in, render the Supabase Login/Signup screen
  if (!isLoggedIn) {
    return (
      <>
        <LoginScreen />
        <AdminSecretModal />
      </>
    );
  }

  // Ensure non-admin users cannot stay in admin viewMode
  React.useEffect(() => {
    if (viewMode === 'admin' && currentUser?.email?.toLowerCase() !== 'adminrohit@gmail.com') {
      setViewMode('user');
    }
  }, [viewMode, currentUser, setViewMode]);

  // Always render main user app (or Admin Panel if in Admin mode)
  if (viewMode === 'admin') {
    if (currentUser?.email?.toLowerCase() !== 'adminrohit@gmail.com') {
      return null;
    }

    return (
      <AdminLayout currentTab={adminTab} onSelectTab={setAdminTab}>
        {adminTab === 'dashboard' && <AdminDashboard />}
        {adminTab === 'apps' && <AdminAppsManager />}
        {adminTab === 'users' && <AdminUserManagement />}
        {adminTab === 'categories' && <AdminAppsManager />}
        {adminTab === 'telegram' && <AdminTelegramManager />}
        {adminTab === 'settings' && <AdminSettings />}
      </AdminLayout>
    );
  }

  // Filter apps based on search query & tier / category selection
  const publishedApps = apps.filter(a => a.status === 'published');
  
  const searchFilteredApps = publishedApps.filter(a => {
    const isVipApp = Boolean(a.isVip || a.category === 'vip');

    const matchesQuery = a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         a.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());

    // Category filter: VIP apps show in 'all' and 'vip' only
    let matchesCat = true;
    if (selectedCategory === 'vip') {
      matchesCat = isVipApp;
    } else if (selectedCategory !== 'all') {
      matchesCat = a.category === selectedCategory && !isVipApp;
    }

    // Tier switcher filter (Normal vs VIP):
    let matchesTier = true;
    if (selectedTier === 'vip') {
      matchesTier = isVipApp;
    }

    return matchesQuery && matchesCat && matchesTier;
  });

  return (
    <div 
      className="min-h-screen pb-24 md:pb-12 font-sans"
      style={{ 
        backgroundColor: themeConfig?.bgColor || '#f1f5f9',
        color: themeConfig?.textColor || '#0f172a'
      }}
    >
      {/* Top Header */}
      <Header />

      {/* Top Green Action Bar with Recharge, Withdraw, Service, Channel & Normal/VIP tabs */}
      <TopActionBar selectedTier={selectedTier} onSelectTier={setSelectedTier} />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* VIEW 1: Profile Tab (if active) */}
        {activeTab === 'profile' && (
          <div className="max-w-2xl mx-auto space-y-4 my-4">
            <button
              onClick={() => setActiveTab('home')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 font-extrabold text-sm shadow-xs transition-all cursor-pointer group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" style={{ color: themeConfig?.primaryColor || '#0ea5e9' }} />
              <span>Back to Home</span>
            </button>

            <div className="p-6 rounded-3xl bg-white shadow-card border border-slate-100 text-center relative overflow-hidden">
              <div 
                className="h-2 w-full absolute top-0 left-0 right-0" 
                style={{ background: `linear-gradient(to right, ${themeConfig?.gradientFrom || '#38bdf8'}, ${themeConfig?.gradientTo || '#0ea5e9'})` }}
              />
              
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'}
                alt={currentUser?.name}
                style={{ borderColor: `${themeConfig?.primaryColor || '#0ea5e9'}40` }}
                className="w-16 h-16 rounded-full object-cover ring-4 mx-auto mb-2"
              />
              <h2 className="text-xl font-extrabold text-slate-900">{currentUser?.name}</h2>
            </div>
          </div>
        )}

        {/* VIEW 2: Search Bar & Product Cards Grid (Synced directly with Firebase DB) */}
        <div className="mb-4">
          <SearchBar />
        </div>

        {/* Loading Skeleton vs Published Apps Vertical List */}
        {isLoadingFirebase ? (
          <div className="flex flex-col gap-3 my-2 max-w-xl mx-auto">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="bg-white rounded-2xl p-4 border border-slate-100 animate-pulse space-y-3">
                <div className="w-full h-28 bg-slate-200 rounded-xl" />
                <div className="space-y-2">
                  <div className="h-4 bg-slate-200 rounded w-full" />
                  <div className="h-3 bg-slate-100 rounded w-3/4" />
                  <div className="h-3 bg-slate-100 rounded w-1/2" />
                </div>
                <div className="h-10 bg-slate-200 rounded-full w-full mt-2" />
              </div>
            ))}
          </div>
        ) : publishedApps.length === 0 ? (
          <div className="my-10 p-8 sm:p-12 text-center bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 shadow-card max-w-md mx-auto">
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3"
              style={{ backgroundColor: `${themeConfig?.primaryColor || '#0ea5e9'}15`, color: themeConfig?.primaryColor || '#0ea5e9' }}
            >
              <Gift className="w-7 h-7" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">Koi product/app available nahi hai</h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Admin ke dwaara naye products publish kiye jaane par yahan live dikhenge.
            </p>
            {currentUser?.email?.toLowerCase() === 'adminrohit@gmail.com' && (
              <button
                onClick={() => setViewMode('admin')}
                className="mt-4 px-4 py-2 rounded-xl btn-3d-sky text-white font-bold text-xs shadow-md cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>Admin Panel M Naye Apps Add Karein</span>
              </button>
            )}
          </div>
        ) : searchFilteredApps.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 max-w-xl mx-auto">
            <p className="text-sm font-semibold text-slate-600">
              No applications matched "{searchQuery}".
            </p>
          </div>
        ) : (
          /* BKT Product List: Single Column Vertical Stack */
          <div id="products-section" className="flex flex-col gap-3.5 my-2 max-w-xl mx-auto scroll-mt-20">
            {searchFilteredApps.map(app => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        )}
      </main>

      {/* Telegram Popup Modal */}
      <TelegramModal />

      {/* Claim Offer Bottom Sheet */}
      <ClaimBottomSheet />

      {/* Secret Admin Modal (Triggered by /admin or #admin or Ctrl+Shift+A) */}
      <AdminSecretModal />

      {/* Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
