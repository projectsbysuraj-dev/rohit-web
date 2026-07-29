import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { AppItem, User, ClaimActivity, TelegramConfig, AppNotification, ThemeConfig } from '../types';
import { INITIAL_APPS, INITIAL_USERS, INITIAL_ACTIVITIES, INITIAL_TELEGRAM_CONFIG, INITIAL_NOTIFICATIONS, INITIAL_THEME_CONFIG } from '../data/initialData';
import { db } from '../lib/firebase';
import { ref, onValue, set, update, remove } from 'firebase/database';
import { loginWithSupabase, registerWithSupabase, deleteUserFromSupabase } from '../lib/supabase';

interface AppContextType {
  isLoggedIn: boolean;
  currentUser: User | null;
  apps: AppItem[];
  users: User[];
  activities: ClaimActivity[];
  telegramConfig: TelegramConfig;
  themeConfig: ThemeConfig;
  showTelegramModal: boolean;
  selectedAppForClaim: AppItem | null;
  notifications: AppNotification[];
  viewMode: 'user' | 'admin';
  activeTab: string;
  searchQuery: string;
  selectedCategory: string;
  adminPassword: string;
  isLoadingFirebase: boolean;
  
  // Actions
  login: (email: string, role?: 'admin' | 'user') => boolean;
  loginWithPhone: (phone: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  registerWithPhone: (name: string, phone: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  register: (name: string, email: string) => void;
  toggleTelegramModal: (open?: boolean) => void;
  setSelectedAppForClaim: (app: AppItem | null) => void;
  claimApp: (app: AppItem) => void;
  addApp: (newApp: Omit<AppItem, 'id' | 'createdAt' | 'totalClaims'>) => void;
  updateApp: (id: string, updated: Partial<AppItem>) => void;
  deleteApp: (id: string) => void;
  deleteAllApps: () => void;
  toggleAppStatus: (id: string) => void;
  updateUserStatus: (id: string, status: 'active' | 'inactive' | 'blocked') => void;
  deleteUser: (id: string) => void;
  deleteAllDemoUsers: () => void;
  clearAllUsers: () => void;
  updateTelegramConfig: (config: Partial<TelegramConfig>) => void;
  updateThemeConfig: (config: Partial<ThemeConfig>) => void;
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
  setViewMode: (mode: 'user' | 'admin') => void;
  setActiveTab: (tab: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  resetToDefaults: () => void;
  saveAdminPassword: (pass: string) => void;
}

// Helper functions to get cached configs to avoid 1-second color jump or popup flicker
const getInitialThemeConfig = (): ThemeConfig => {
  try {
    const saved = localStorage.getItem('rohit_theme_config');
    if (saved) return JSON.parse(saved);
  } catch (e) {
    // fallback
  }
  return INITIAL_THEME_CONFIG;
};

const getInitialTelegramConfig = (): TelegramConfig => {
  try {
    const saved = localStorage.getItem('rohit_tg_config');
    if (saved) return JSON.parse(saved);
  } catch (e) {
    // fallback
  }
  return INITIAL_TELEGRAM_CONFIG;
};

const applyThemeCssVars = (config: ThemeConfig) => {
  if (!config) return;
  document.documentElement.style.setProperty('--site-bg', config.bgColor || '#f1f5f9');
  document.documentElement.style.setProperty('--primary-color', config.primaryColor || '#0ea5e9');
  document.documentElement.style.setProperty('--gradient-from', config.gradientFrom || '#38bdf8');
  document.documentElement.style.setProperty('--gradient-to', config.gradientTo || '#0ea5e9');
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [apps, setApps] = useState<AppItem[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [activities, setActivities] = useState<ClaimActivity[]>([]);
  const [telegramConfig, setTelegramConfig] = useState<TelegramConfig>(getInitialTelegramConfig);
  const [themeConfig, setThemeConfig] = useState<ThemeConfig>(() => {
    const initial = getInitialThemeConfig();
    applyThemeCssVars(initial);
    return initial;
  });
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [adminPassword, setAdminPassword] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('admin_panel_password');
      if (saved && saved.trim()) return saved.trim();
    } catch (e) {}
    return 'AdminRohit';
  });
  const [isLoadingFirebase, setIsLoadingFirebase] = useState<boolean>(true);

  // Load saved session from localStorage if available
  const getInitialUserSession = (): { user: User | null; loggedIn: boolean } => {
    try {
      const saved = localStorage.getItem('rohit_user_session');
      if (saved) {
        const u = JSON.parse(saved);
        if (u && typeof u === 'object') {
          if (u.email?.toLowerCase() !== 'adminrohit@gmail.com') {
            u.role = 'user';
          } else {
            u.role = 'admin';
          }
          return { user: u, loggedIn: true };
        }
      }
    } catch (e) {}
    return { user: null, loggedIn: false };
  };

  const initialSession = getInitialUserSession();
  const [currentUser, setCurrentUser] = useState<User | null>(initialSession.user);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(initialSession.loggedIn);

  const [showTelegramModal, setShowTelegramModal] = useState<boolean>(false);

  const [selectedAppForClaim, setSelectedAppForClaim] = useState<AppItem | null>(null);
  const [viewMode, setViewMode] = useState<'user' | 'admin'>('user');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const autoPopupTriggeredRef = useRef<boolean>(false);

  // Auto show Telegram popup strictly ONCE on site open or page refresh
  useEffect(() => {
    if (autoPopupTriggeredRef.current) return;

    if (telegramConfig.enabled !== false) {
      autoPopupTriggeredRef.current = true;
      const timer = setTimeout(() => {
        setShowTelegramModal(true);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [telegramConfig.enabled]);

  // ----------------------------------------------------
  // FIREBASE REALTIME DATABASE REAL-TIME SUBSCRIBERS
  // ----------------------------------------------------
  useEffect(() => {
    // 1. Apps Listener
    const appsRef = ref(db, 'apps');
    const unsubscribeApps = onValue(appsRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val();
        const appsList: AppItem[] = Array.isArray(val)
          ? val.filter(Boolean)
          : Object.values(val);
        setApps(appsList);
      } else {
        setApps([]);
      }
      setIsLoadingFirebase(false);
    }, (error) => {
      console.error('Firebase apps listener error:', error);
      setIsLoadingFirebase(false);
    });

    // 2. Users Listener
    const usersRef = ref(db, 'users');
    const unsubscribeUsers = onValue(usersRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val();
        const usersList: User[] = Array.isArray(val)
          ? val.filter(Boolean)
          : Object.values(val);
        setUsers(usersList);
      } else {
        setUsers([]);
      }
    });

    // 3. Activities Listener
    const actRef = ref(db, 'activities');
    const unsubscribeAct = onValue(actRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val();
        const actList: ClaimActivity[] = Array.isArray(val)
          ? val.filter(Boolean)
          : Object.values(val);
        // Sort newest first
        actList.sort((a, b) => (b.id > a.id ? 1 : -1));
        setActivities(actList);
      } else {
        setActivities([]);
      }
    });

    // 4. Telegram Config Listener
    const tgRef = ref(db, 'telegramConfig');
    const unsubscribeTg = onValue(tgRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val();
        setTelegramConfig(val);
        try { localStorage.setItem('rohit_tg_config', JSON.stringify(val)); } catch (e) {}
      } else {
        setTelegramConfig(INITIAL_TELEGRAM_CONFIG);
      }
    });

    // 5. Notifications Listener
    const notifRef = ref(db, 'notifications');
    const unsubscribeNotif = onValue(notifRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val();
        const notifList: AppNotification[] = Array.isArray(val)
          ? val.filter(Boolean)
          : Object.values(val);
        notifList.sort((a, b) => (b.id > a.id ? 1 : -1));
        setNotifications(notifList);
      } else {
        setNotifications([]);
      }
    });

    // 6. Admin Settings Password Listener
    const adminRef = ref(db, 'adminSettings/password');
    const unsubscribeAdmin = onValue(adminRef, (snapshot) => {
      if (snapshot.exists() && snapshot.val()) {
        const passVal = String(snapshot.val()).trim();
        setAdminPassword(passVal);
        try { localStorage.setItem('admin_panel_password', passVal); } catch (e) {}
      } else {
        let initialPass = 'AdminRohit';
        try {
          const saved = localStorage.getItem('admin_panel_password');
          if (saved && saved.trim()) initialPass = saved.trim();
        } catch (e) {}
        setAdminPassword(initialPass);
      }
    });

    // 7. Theme Config Listener
    const themeRef = ref(db, 'themeConfig');
    const unsubscribeTheme = onValue(themeRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val();
        setThemeConfig(val);
        applyThemeCssVars(val);
        try { localStorage.setItem('rohit_theme_config', JSON.stringify(val)); } catch (e) {}
      } else {
        setThemeConfig(INITIAL_THEME_CONFIG);
        applyThemeCssVars(INITIAL_THEME_CONFIG);
      }
    });

    return () => {
      unsubscribeApps();
      unsubscribeUsers();
      unsubscribeAct();
      unsubscribeTg();
      unsubscribeNotif();
      unsubscribeAdmin();
      unsubscribeTheme();
    };
  }, []);

  // Auth actions
  const loginWithPhone = async (phone: string, pass: string) => {
    const res = await loginWithSupabase(phone, pass);
    if (res.success && res.user) {
      const userObj: User = {
        id: res.user.id,
        name: res.user.name,
        email: res.user.email,
        phone: res.user.phone,
        password: pass,
        role: 'user',
        status: 'active',
        registeredDate: new Date().toISOString().split('T')[0],
        lastLogin: 'Just Now',
        totalEarned: 0,
        claimsCount: 0,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      };
      setCurrentUser(userObj);
      setIsLoggedIn(true);
      setViewMode('user');
      setShowTelegramModal(true);
      try { localStorage.setItem('rohit_user_session', JSON.stringify(userObj)); } catch(e) {}
      set(ref(db, `users/${userObj.id}`), userObj);
      return { success: true };
    } else {
      return { success: false, error: res.error || 'Login failed' };
    }
  };

  const registerWithPhone = async (name: string, phone: string, pass: string) => {
    const res = await registerWithSupabase(name, phone, pass);
    if (res.success && res.user) {
      const userObj: User = {
        id: res.user.id,
        name: name,
        email: res.user.email,
        phone: phone,
        password: pass,
        role: 'user',
        status: 'active',
        registeredDate: new Date().toISOString().split('T')[0],
        lastLogin: 'Just Now',
        totalEarned: 0,
        claimsCount: 0,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      };
      setCurrentUser(userObj);
      setIsLoggedIn(true);
      setViewMode('user');
      setShowTelegramModal(true);
      try { localStorage.setItem('rohit_user_session', JSON.stringify(userObj)); } catch(e) {}
      set(ref(db, `users/${userObj.id}`), userObj);

      const notif: AppNotification = {
        id: `notif-${Date.now()}`,
        title: 'New Supabase User Registered 🚀',
        message: `${name} (${phone}) registered on Buy Sell App.`,
        type: 'user',
        timestamp: 'Just now',
        read: false
      };
      set(ref(db, `notifications/${notif.id}`), notif);

      return { success: true };
    } else {
      return { success: false, error: 'Registration failed. Kripya punah prayas karein.' };
    }
  };

  const login = (email: string, role: 'admin' | 'user' = 'user') => {
    const cleanEmail = email.trim().toLowerCase();
    
    // STRICT ADMIN GUARD: Only adminrohit@gmail.com can be admin
    let finalRole: 'admin' | 'user' = role;
    if (cleanEmail === 'adminrohit@gmail.com') {
      finalRole = 'admin';
    } else {
      finalRole = 'user';
    }

    const foundUser = users.find(u => u.email.toLowerCase() === cleanEmail);
    if (foundUser) {
      if (foundUser.status === 'blocked') {
        alert('Your account has been suspended by Admin. Please contact support.');
        return false;
      }
      const updatedUser = { ...foundUser, role: finalRole };
      setCurrentUser(updatedUser);
      setIsLoggedIn(true);
      setShowTelegramModal(true);
      try { localStorage.setItem('rohit_user_session', JSON.stringify(updatedUser)); } catch(e) {}
      setViewMode(finalRole === 'admin' ? 'admin' : 'user');
      return true;
    } else {
      // Create quick user if not found
      const newUser: User = {
        id: finalRole === 'admin' ? 'admin-rohit' : `u-${Date.now()}`,
        name: finalRole === 'admin' ? 'AdminRohit' : cleanEmail.split('@')[0],
        email: cleanEmail,
        role: finalRole,
        status: 'active',
        registeredDate: new Date().toISOString().split('T')[0],
        lastLogin: 'Just Now',
        totalEarned: 0,
        claimsCount: 0,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      };
      set(ref(db, `users/${newUser.id}`), newUser);
      setCurrentUser(newUser);
      setIsLoggedIn(true);
      setShowTelegramModal(true);
      try { localStorage.setItem('rohit_user_session', JSON.stringify(newUser)); } catch(e) {}
      setViewMode(finalRole === 'admin' ? 'admin' : 'user');
      return true;
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
    try { localStorage.removeItem('rohit_user_session'); } catch (e) {}
    setViewMode('user');
    setActiveTab('home');
  };

  const register = (name: string, email: string) => {
    const newUser: User = {
      id: `u-${Date.now()}`,
      name,
      email,
      role: 'user',
      status: 'active',
      registeredDate: new Date().toISOString().split('T')[0],
      lastLogin: 'Just Now',
      totalEarned: 0,
      claimsCount: 0,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
    };
    set(ref(db, `users/${newUser.id}`), newUser);
    setCurrentUser(newUser);
    setIsLoggedIn(true);
    setShowTelegramModal(true);
    setViewMode('user');

    // Add notification to admin in Firebase
    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: 'New User Registered',
      message: `${name} (${email}) joined Rohit Loots.`,
      type: 'user',
      timestamp: 'Just now',
      read: false
    };
    set(ref(db, `notifications/${notif.id}`), notif);
  };

  const toggleTelegramModal = (open?: boolean) => {
    setShowTelegramModal(prev => (open !== undefined ? open : !prev));
  };

  const claimApp = (app: AppItem) => {
    // 1. Increment app totalClaims in Firebase
    const updatedClaims = (app.totalClaims || 0) + 1;
    update(ref(db, `apps/${app.id}`), { totalClaims: updatedClaims });

    // 2. Record activity in Firebase
    const newActivity: ClaimActivity = {
      id: `act-${Date.now()}`,
      userId: currentUser?.id || 'u-guest',
      userName: currentUser?.name || 'Guest User',
      appId: app.id,
      appName: app.name,
      appLogo: app.logo,
      rewardAmount: app.rewardAmount,
      status: 'completed',
      date: 'Just Now',
      transactionRef: `RL-TXN-${Math.floor(1000 + Math.random() * 9000)}`
    };
    set(ref(db, `activities/${newActivity.id}`), newActivity);

    // 3. Update current user earnings in Firebase
    if (currentUser) {
      const addedVal = typeof app.rewardAmount === 'number' ? app.rewardAmount : (parseFloat(String(app.rewardAmount).replace(/[^0-9.]/g, '')) || 0);
      const updatedUser: User = {
        ...currentUser,
        totalEarned: (currentUser.totalEarned || 0) + addedVal,
        claimsCount: (currentUser.claimsCount || 0) + 1
      };
      setCurrentUser(updatedUser);
      set(ref(db, `users/${currentUser.id}`), updatedUser);
    }

    // 4. Add notification in Firebase
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: 'Claim Successful! 🎁',
      message: `You claimed ₹${app.rewardAmount} from ${app.name}. Follow instructions on referral site.`,
      type: 'claim',
      timestamp: 'Just now',
      read: false
    };
    set(ref(db, `notifications/${newNotif.id}`), newNotif);
  };

  // ----------------------------------------------------
  // ADMIN APP MANAGEMENT (CREATE, EDIT, DELETE VIA FIREBASE)
  // ----------------------------------------------------
  const addApp = (newApp: Omit<AppItem, 'id' | 'createdAt' | 'totalClaims'>) => {
    const created: AppItem = {
      ...newApp,
      id: `app-${Date.now()}`,
      totalClaims: 0,
      createdAt: new Date().toISOString(),
      categoryLabel: newApp.category === 'latest' ? 'Latest Application' : newApp.category === 'daily' ? 'Daily Buy Sell App' : 'Bonus Claim Only'
    };
    
    // Save directly to Firebase RTDB
    set(ref(db, `apps/${created.id}`), created);

    // Update local state and sync apps map to RTDB
    const updatedApps = [created, ...apps];
    setApps(updatedApps);
    const appsMap = updatedApps.reduce((acc, a) => ({ ...acc, [a.id]: a }), {});
    set(ref(db, 'apps'), appsMap);

    // Add notification in Firebase RTDB
    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: 'New App Published 🚀',
      message: `${created.name} (Reward: ₹${created.rewardAmount}) is now live.`,
      type: 'reward',
      timestamp: 'Just now',
      read: false
    };
    set(ref(db, `notifications/${notif.id}`), notif);
  };

  const updateApp = (id: string, updated: Partial<AppItem>) => {
    const updatedApps = apps.map(a => a.id === id ? { ...a, ...updated } : a);
    setApps(updatedApps);
    update(ref(db, `apps/${id}`), updated);
  };

  const deleteApp = (id: string) => {
    // 1. Update React state immediately for responsive UI
    const updatedApps = apps.filter(a => a.id !== id);
    setApps(updatedApps);

    // 2. Remove node from Firebase RTDB and re-sync clean object map
    remove(ref(db, `apps/${id}`));
    if (updatedApps.length === 0) {
      set(ref(db, 'apps'), null);
    } else {
      const appsMap = updatedApps.reduce((acc, a) => ({ ...acc, [a.id]: a }), {});
      set(ref(db, 'apps'), appsMap);
    }

    if (selectedAppForClaim?.id === id) {
      setSelectedAppForClaim(null);
    }
  };

  const deleteAllApps = () => {
    setApps([]);
    set(ref(db, 'apps'), null);
    setSelectedAppForClaim(null);
  };

  const toggleAppStatus = (id: string) => {
    const currentApp = apps.find(a => a.id === id);
    if (currentApp) {
      const newStatus = currentApp.status === 'published' ? 'draft' : 'published';
      const updatedApps = apps.map(a => a.id === id ? { ...a, status: newStatus as 'published' | 'draft' } : a);
      setApps(updatedApps);
      update(ref(db, `apps/${id}`), { status: newStatus });
    }
  };

  // User management
  const updateUserStatus = (id: string, status: 'active' | 'inactive' | 'blocked') => {
    const updatedUsers = users.map(u => u.id === id ? { ...u, status } : u);
    setUsers(updatedUsers);
    update(ref(db, `users/${id}`), { status });
  };

  const deleteUser = async (id: string) => {
    const targetUser = users.find(u => u.id === id);
    if (targetUser) {
      await deleteUserFromSupabase(targetUser.phone, targetUser.id, targetUser.email);
    }

    // 1. Update React state immediately
    const updatedList = users.filter(u => u.id !== id);
    setUsers(updatedList);

    // 2. Remove node from Firebase RTDB and re-sync
    await remove(ref(db, `users/${id}`));
    if (targetUser?.phone) {
      const cleanPhone = targetUser.phone.trim().replace(/\D/g, '');
      await remove(ref(db, `supabase_users/${cleanPhone}`));
    }

    if (updatedList.length === 0) {
      await set(ref(db, 'users'), null);
    } else {
      const usersMap = updatedList.reduce((acc, u) => ({ ...acc, [u.id]: u }), {});
      await set(ref(db, 'users'), usersMap);
    }
  };

  const deleteAllDemoUsers = async () => {
    const demoUsers = users.filter(u => u.id.startsWith('u-') || u.email.endsWith('@rohittricks.com'));
    for (const du of demoUsers) {
      await deleteUserFromSupabase(du.phone, du.id, du.email);
      await remove(ref(db, `users/${du.id}`));
    }

    const realUsers = users.filter(u => !u.id.startsWith('u-') && !u.email.endsWith('@rohittricks.com'));
    setUsers(realUsers);
    if (realUsers.length === 0) {
      await set(ref(db, 'users'), null);
    } else {
      const usersMap = realUsers.reduce((acc, u) => ({ ...acc, [u.id]: u }), {});
      await set(ref(db, 'users'), usersMap);
    }
  };

  const clearAllUsers = async () => {
    for (const u of users) {
      await deleteUserFromSupabase(u.phone, u.id, u.email);
    }
    setUsers([]);
    await set(ref(db, 'users'), null);
    await set(ref(db, 'supabase_users'), null);
    try { localStorage.removeItem('rohit_supabase_users'); } catch (e) {}
  };

  const updateTelegramConfig = (config: Partial<TelegramConfig>) => {
    const updated = { ...telegramConfig, ...config };
    set(ref(db, 'telegramConfig'), updated);
  };

  const updateThemeConfig = (config: Partial<ThemeConfig>) => {
    const updated = { ...themeConfig, ...config };
    set(ref(db, 'themeConfig'), updated);
  };

  const handleSetViewMode = (mode: 'user' | 'admin') => {
    if (mode === 'admin') {
      if (currentUser?.email?.toLowerCase() === 'adminrohit@gmail.com') {
        setViewMode('admin');
      } else {
        setViewMode('user');
      }
    } else {
      setViewMode('user');
    }
  };

  const markNotificationAsRead = (id: string) => {
    update(ref(db, `notifications/${id}`), { read: true });
  };

  const clearAllNotifications = () => {
    set(ref(db, 'notifications'), null);
  };

  const saveAdminPassword = (pass: string) => {
    const trimmed = pass.trim();
    if (!trimmed) return;
    set(ref(db, 'adminSettings/password'), trimmed);
    setAdminPassword(trimmed);
    try { localStorage.setItem('admin_panel_password', trimmed); } catch (e) {}
  };

  const resetToDefaults = () => {
    const initialAppsObj = INITIAL_APPS.reduce((acc, app) => ({ ...acc, [app.id]: app }), {});
    const initialUsersObj = INITIAL_USERS.reduce((acc, u) => ({ ...acc, [u.id]: u }), {});
    const initialActObj = INITIAL_ACTIVITIES.reduce((acc, a) => ({ ...acc, [a.id]: a }), {});
    const initialNotifObj = INITIAL_NOTIFICATIONS.reduce((acc, n) => ({ ...acc, [n.id]: n }), {});

    set(ref(db, 'apps'), initialAppsObj);
    set(ref(db, 'users'), initialUsersObj);
    set(ref(db, 'activities'), initialActObj);
    set(ref(db, 'telegramConfig'), INITIAL_TELEGRAM_CONFIG);
    set(ref(db, 'themeConfig'), INITIAL_THEME_CONFIG);
    set(ref(db, 'notifications'), initialNotifObj);
    set(ref(db, 'adminSettings/password'), '12345');
  };

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        currentUser,
        apps,
        users,
        activities,
        telegramConfig,
        themeConfig,
        showTelegramModal,
        selectedAppForClaim,
        notifications,
        viewMode,
        activeTab,
        searchQuery,
        selectedCategory,
        adminPassword,
        isLoadingFirebase,

        login,
        loginWithPhone,
        registerWithPhone,
        logout,
        register,
        toggleTelegramModal,
        setSelectedAppForClaim,
        claimApp,
        addApp,
        updateApp,
        deleteApp,
        deleteAllApps,
        toggleAppStatus,
        updateUserStatus,
        deleteUser,
        deleteAllDemoUsers,
        clearAllUsers,
        updateTelegramConfig,
        updateThemeConfig,
        markNotificationAsRead,
        clearAllNotifications,
        setViewMode: handleSetViewMode,
        setActiveTab,
        setSearchQuery,
        setSelectedCategory,
        resetToDefaults,
        saveAdminPassword,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
