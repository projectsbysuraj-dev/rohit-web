import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Lock, 
  Phone, 
  UserCheck, 
  Sparkles, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  Database, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  Globe,
  Gift,
  TrendingUp,
  Zap,
  Shield,
  Headphones,
  ShoppingBag,
  Send
} from 'lucide-react';
import { motion } from 'motion/react';
import logoImg from '../assets/images/exact_buy_sell_logo_1785342630427.jpg';
import bannerImg from '../assets/images/exact_welcome_banner_1785341261462.jpg';

export const LoginScreen: React.FC = () => {
  const { loginWithPhone, registerWithPhone, login, themeConfig, telegramConfig, adminPassword } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');

  // Form states - Name, Phone, Password, Confirm Password
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [hasJoinedTelegram, setHasJoinedTelegram] = useState(false);

  // Password visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Status states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Primary Theme Colors, Backgrounds & Images chosen by Admin Panel
  const bgColor = themeConfig?.bgColor || '#f1f5f9';
  const cardBgColor = themeConfig?.cardBgColor || '#ffffff';
  const primaryColor = themeConfig?.primaryColor || '#0ea5e9';
  const gradientFrom = themeConfig?.gradientFrom || '#38bdf8';
  const gradientTo = themeConfig?.gradientTo || '#0ea5e9';
  const activeLogoImg = themeConfig?.logoUrl || logoImg;
  const activeBannerImg = themeConfig?.registrationBannerUrl || bannerImg;
  const activeBgImg = themeConfig?.registrationBgImageUrl;

  // Determine dark vs light mode from background luminance or preset
  const isDark = (themeConfig?.bgColor && (
    themeConfig.bgColor.startsWith('#0') || 
    themeConfig.bgColor.startsWith('#1') || 
    themeConfig.bgColor.startsWith('#2')
  )) || themeConfig?.presetName?.toLowerCase().includes('dark');

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow numeric digits up to 10 digits
    const val = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    // Admin Login Check
    const inputIdentifier = phone.trim().toLowerCase();
    const inputPassword = password.trim();
    const expectedAdminPass = (adminPassword && adminPassword.trim()) ? adminPassword.trim() : 'AdminRohit';

    if (inputIdentifier === 'adminrohit@gmail.com' || inputIdentifier === 'adminrohit' || inputIdentifier === 'admin') {
      if (inputPassword === expectedAdminPass) {
        login('adminrohit@gmail.com', 'admin');
        setSuccessMsg(language === 'English' ? 'Welcome to Admin Panel! Redirecting...' : 'Admin Panel mein Swagat hai! Redirection...');
        return;
      } else {
        setError(language === 'English' ? 'Invalid Admin Password!' : 'Galat Admin Password!');
        return;
      }
    }

    if (phone.length < 10) {
      setError(language === 'English' ? 'Please enter a valid 10-digit mobile number.' : 'Kripya 10 digit ka sahi mobile number darj karein.');
      return;
    }

    if (!password || password.length < 4) {
      setError(language === 'English' ? 'Password must be at least 4 characters long.' : 'Password kam se kam 4 characters ka hona chahiye.');
      return;
    }

    if (mode === 'register') {
      if (!hasJoinedTelegram) {
        setError(language === 'English' ? 'Please click "Join Official Telegram" button first to complete registration.' : 'Registration ke liye pehle "Official Telegram Join Karein" button par click karein.');
        return;
      }

      if (confirmPassword && password !== confirmPassword) {
        setError(language === 'English' ? 'Passwords do not match.' : 'Dono password match nahi kar rahe hain.');
        return;
      }

      const userName = name.trim() || `User_${phone.slice(-4)}`;
      setLoading(true);
      const res = await registerWithPhone(userName, phone, password);
      setLoading(false);

      if (res.success) {
        setSuccessMsg(language === 'English' ? 'Account created successfully!' : 'Account safaltapoorvak ban gaya!');
      } else {
        setError(res.error || (language === 'English' ? 'Registration failed. Please try again.' : 'Registration nahi ho paya. Kripya punah prayas karein.'));
      }
    } else {
      setLoading(true);
      const res = await loginWithPhone(phone, password);
      setLoading(false);

      if (res.success) {
        setSuccessMsg(language === 'English' ? 'Logged in successfully!' : 'Account login ho gaya!');
      } else {
        setError(res.error || (language === 'English' ? 'Login failed. Please check credentials.' : 'Login nahi ho paya. Credentials check karein.'));
      }
    }
  };

  const handleQuickDemo = (role: 'admin' | 'user') => {
    if (role === 'admin') {
      login('adminrohit@gmail.com', 'admin');
    } else {
      login('9999999999@user.app', 'user');
    }
  };

  return (
    <div 
      className="min-h-screen w-full relative flex flex-col items-center justify-center p-3 sm:p-6 overflow-x-hidden font-sans transition-colors duration-500"
      style={{ 
        backgroundColor: bgColor,
        color: isDark ? '#f8fafc' : '#0f172a'
      }}
    >
      {/* Admin Selected Background Image Theme */}
      {activeBgImg && (
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none transition-all duration-700 opacity-25 mix-blend-overlay"
          style={{ backgroundImage: `url("${activeBgImg}")` }}
        />
      )}

      {/* Background Ambient Glows dynamically driven by theme colors with high intensity */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full blur-[80px] opacity-65 animate-pulse"
          style={{ backgroundColor: gradientFrom }}
        />
        <div 
          className="absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full blur-[80px] opacity-65 animate-pulse delay-500"
          style={{ backgroundColor: gradientTo }}
        />
        <div 
          className="absolute -bottom-32 left-1/4 w-[420px] h-[420px] rounded-full blur-[70px] opacity-55 animate-pulse delay-1000"
          style={{ backgroundColor: primaryColor }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8888881a_1px,transparent_1px),linear-gradient(to_bottom,#8888881a_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* Top Bar: Brand Logo & Language Switcher */}
      <div className="relative z-10 w-full max-w-sm flex items-center justify-between pt-1 pb-2">
        <div className="flex items-center gap-2">
          <div 
            className="relative w-9 h-9 rounded-full p-0.5 shadow-md"
            style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }}
          >
            <img
              src={activeLogoImg}
              alt="Buy Sell App Logo"
              className="w-full h-full object-cover rounded-full bg-white"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-xs font-black tracking-wide flex items-center gap-1" style={{ color: isDark ? '#ffffff' : '#0f172a' }}>
              BUY SELL APP
              <Sparkles className="w-3 h-3" style={{ color: gradientFrom }} />
            </h2>
            <span className="text-[9px] font-bold uppercase tracking-wider block -mt-0.5" style={{ color: gradientFrom }}>
              Rohit Tricks • Official
            </span>
          </div>
        </div>

        {/* Language Switcher */}
        <button
          type="button"
          onClick={() => setLanguage(l => l === 'English' ? 'Hindi' : 'English')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-semibold transition-all cursor-pointer shadow-sm ${
            isDark 
              ? 'border-slate-700/80 text-slate-200 hover:text-white' 
              : 'border-slate-200/80 text-slate-700 hover:text-slate-900'
          }`}
          style={{ backgroundColor: cardBgColor }}
        >
          <Globe className="w-3 h-3" style={{ color: primaryColor }} />
          <span>{language}</span>
        </button>
      </div>

      {/* TOP PROMINENT BANNER IMAGE (Configured from Admin Panel) */}
      <motion.div 
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={`relative z-10 w-full max-w-sm mb-3.5 rounded-2xl overflow-hidden shadow-xl border group transition-all ${
          isDark ? 'border-slate-800/80' : 'border-slate-200/80'
        }`}
        style={{
          backgroundColor: cardBgColor,
          boxShadow: `0 10px 30px -5px ${primaryColor}25, 0 4px 12px -2px rgba(0,0,0,0.05)`
        }}
      >
        <img 
          src={activeBannerImg} 
          alt="Registration Page Theme Banner" 
          className="w-full h-auto max-h-56 object-contain sm:object-cover rounded-2xl block transform group-hover:scale-[1.01] transition-all duration-500 shadow-md"
          style={{
            filter: 'contrast(1.05) brightness(1.02) saturate(1.08)',
            imageRendering: 'crisp-edges'
          }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 ring-1 ring-black/5 rounded-2xl pointer-events-none" />
      </motion.div>

      {/* Main Glass Form Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={`relative z-10 w-full max-w-sm backdrop-blur-2xl rounded-[28px] p-5 shadow-2xl border overflow-hidden mb-2 transition-all ${
          isDark ? 'border-slate-800/80' : 'border-slate-200/80'
        }`}
        style={{
          backgroundColor: cardBgColor ? cardBgColor : (isDark ? '#1e293b' : '#ffffff'),
          boxShadow: `0 20px 40px -15px ${isDark ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.08)'}, 0 0 30px -10px ${primaryColor}20`
        }}
      >
        {/* Subtle Ambient Decorative Glowing Blurs inside card */}
        <div 
          className="absolute -top-16 -right-16 w-36 h-36 rounded-full blur-3xl pointer-events-none opacity-20"
          style={{ background: gradientFrom }}
        />
        <div 
          className="absolute -bottom-16 -left-16 w-36 h-36 rounded-full blur-3xl pointer-events-none opacity-15"
          style={{ background: gradientTo }}
        />

        {/* Tab Header: Segmented Pill Design */}
        <div className={`relative flex p-1 rounded-2xl mb-4 text-xs font-extrabold border shadow-inner relative z-10 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-100 border-slate-200/70'
        }`}>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
              setSuccessMsg('');
            }}
            className={`flex-1 py-2 rounded-xl text-center transition-all duration-300 relative z-10 cursor-pointer ${
              mode === 'login' 
                ? 'text-white font-black shadow-md' 
                : (isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
            }`}
          >
            {mode === 'login' && (
              <motion.div
                layoutId="activeTabPill"
                className="absolute inset-0 rounded-xl shadow-md"
                style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-20">
              {language === 'English' ? 'Login' : 'लॉग इन'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
              setSuccessMsg('');
            }}
            className={`flex-1 py-2 rounded-xl text-center transition-all duration-300 relative z-10 cursor-pointer ${
              mode === 'register' 
                ? 'text-white font-black shadow-md' 
                : (isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
            }`}
          >
            {mode === 'register' && (
              <motion.div
                layoutId="activeTabPill"
                className="absolute inset-0 rounded-xl shadow-md"
                style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-20">
              {language === 'English' ? 'Register' : 'रजिस्टर'}
            </span>
          </button>
        </div>

        {/* Status Alerts */}
        {error && (
          <div className="mb-3 p-2.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-3 p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form Inputs */}
        <form onSubmit={handleSubmit} className="space-y-2.5 relative z-10">
          {/* Full Name Input (For Register) */}
          {mode === 'register' && (
            <div 
              className={`relative flex items-center rounded-2xl border transition-all p-1 pl-3.5 focus-within:ring-2 focus-within:ring-sky-500/20 ${
                isDark ? 'border-slate-800 focus-within:border-sky-500' : 'border-slate-200/90 focus-within:border-sky-500'
              }`}
              style={{ backgroundColor: isDark ? '#0f172a99' : `${bgColor}70` }}
            >
              <UserCheck className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder={language === 'English' ? 'Enter Full Name' : 'Aapka Pura Naam'}
                className={`w-full bg-transparent text-xs font-semibold focus:outline-none pr-3 py-1.5 ${
                  isDark ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'
                }`}
              />
            </div>
          )}

          {/* Phone Number Input (+91 Prefix Pill) */}
          <div 
            className={`relative flex items-center rounded-2xl border transition-all p-1 pl-2.5 focus-within:ring-2 focus-within:ring-sky-500/20 ${
              isDark ? 'border-slate-800 focus-within:border-sky-500' : 'border-slate-200/90 focus-within:border-sky-500'
            }`}
            style={{ backgroundColor: isDark ? '#0f172a99' : `${bgColor}70` }}
          >
            <span 
              className={`font-extrabold text-[11px] border px-2.5 py-1 rounded-xl mr-2 shrink-0 shadow-2xs ${
                isDark ? 'border-slate-700' : 'border-slate-200/80'
              }`}
              style={{ backgroundColor: cardBgColor, color: gradientFrom }}
            >
              +91
            </span>
            <input
              type="tel"
              required
              maxLength={10}
              value={phone}
              onChange={handlePhoneChange}
              placeholder={language === 'English' ? 'Enter Phone Number' : 'Mobile Number Darj Karein'}
              className={`w-full bg-transparent text-xs font-mono font-extrabold focus:outline-none pr-3 py-1.5 tracking-wider ${
                isDark ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'
              }`}
            />
          </div>

          {/* Password Input */}
          <div 
            className={`relative flex items-center rounded-2xl border transition-all p-1 pl-3.5 focus-within:ring-2 focus-within:ring-sky-500/20 ${
              isDark ? 'border-slate-800 focus-within:border-sky-500' : 'border-slate-200/90 focus-within:border-sky-500'
            }`}
            style={{ backgroundColor: isDark ? '#0f172a99' : `${bgColor}70` }}
          >
            <Lock className="w-3.5 h-3.5 mr-2 shrink-0" style={{ color: gradientFrom }} />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder={
                mode === 'register' 
                  ? (language === 'English' ? 'Please new password' : 'Naya password banayein') 
                  : (language === 'English' ? 'Enter password' : 'Password darj karein')
              }
              className={`w-full bg-transparent text-xs font-semibold focus:outline-none pr-8 py-1.5 ${
                isDark ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 text-slate-400 hover:text-slate-300 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Confirm Password Input (Register only) */}
          {mode === 'register' && (
            <div 
              className={`relative flex items-center rounded-2xl border transition-all p-1 pl-3.5 focus-within:ring-2 focus-within:ring-sky-500/20 ${
                isDark ? 'border-slate-800 focus-within:border-sky-500' : 'border-slate-200/90 focus-within:border-sky-500'
              }`}
              style={{ backgroundColor: isDark ? '#0f172a99' : `${bgColor}70` }}
            >
              <Lock className="w-3.5 h-3.5 mr-2 shrink-0" style={{ color: gradientFrom }} />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder={language === 'English' ? 'Please new password again' : 'Password dobara darj karein'}
                className={`w-full bg-transparent text-xs font-semibold focus:outline-none pr-8 py-1.5 ${
                  isDark ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 text-slate-400 hover:text-slate-300 cursor-pointer"
              >
                {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
          )}

          {/* Telegram Join Button (Required for Register) */}
          {mode === 'register' && (
            <div className="pt-1 space-y-1">
              <button
                type="button"
                onClick={() => {
                  const tgUrl = telegramConfig?.channelLink || 'https://t.me/RohitTricksOfficial';
                  window.open(tgUrl, '_blank');
                  setHasJoinedTelegram(true);
                  setError('');
                }}
                className={`w-full py-2.5 px-3.5 rounded-2xl font-extrabold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg active:scale-[0.98] ${
                  hasJoinedTelegram
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-emerald-500/25 ring-1 ring-emerald-400/30'
                    : 'bg-gradient-to-r from-[#0088cc] to-[#00aaff] text-white shadow-sky-500/30 ring-1 ring-sky-300/40 animate-pulse'
                }`}
              >
                <Send className="w-3.5 h-3.5 shrink-0" />
                {hasJoinedTelegram ? (
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-100" />
                    {language === 'English' ? 'Telegram Joined ✓' : 'Telegram Join Ho Gaya ✓'}
                  </span>
                ) : (
                  <span>
                    {language === 'English' ? 'Join Official Telegram (Required)' : 'Official Telegram Join Karein (Jaruri)'}
                  </span>
                )}
              </button>
              <p className="text-[10px] text-slate-500 text-center font-medium">
                {hasJoinedTelegram 
                  ? (language === 'English' ? '✓ Telegram verified! Click Register below.' : '✓ Telegram verified! Ab Register button dabayein.') 
                  : (language === 'English' ? '* Telegram Join karna zaruri hai' : '* Telegram Join karna zaruri hai')}
              </p>
            </div>
          )}

          {/* Submit Button dynamically themed */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-3 py-2.5 px-5 rounded-full text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 group active:scale-[0.99] disabled:opacity-70"
            style={{ 
              background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
              boxShadow: `0 8px 20px -4px ${primaryColor}40`
            }}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verification...</span>
              </>
            ) : (
              <>
                <span>{mode === 'register' ? (language === 'English' ? 'Register' : 'रजिस्टर करें') : (language === 'English' ? 'Login' : 'लॉग इन करें')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </>
            )}
          </button>
        </form>

        {/* Footer shortcuts */}
        <div className={`mt-3 pt-2.5 border-t text-center ${isDark ? 'border-slate-800' : 'border-slate-200/80'}`}>
          <div className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {mode === 'login' ? (
              <>
                Naya account chahiye?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError('');
                  }}
                  className="font-extrabold hover:underline cursor-pointer"
                  style={{ color: gradientFrom }}
                >
                  Register Karein
                </button>
              </>
            ) : (
              <>
                Pehle se account hai?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className="font-extrabold hover:underline cursor-pointer"
                  style={{ color: gradientFrom }}
                >
                  Login Karein
                </button>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};


