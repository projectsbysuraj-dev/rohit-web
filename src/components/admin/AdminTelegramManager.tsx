import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Send, 
  Eye, 
  Save, 
  CheckCircle2, 
  Sparkles, 
  Shield, 
  ExternalLink, 
  MessageSquare, 
  Headset, 
  Wallet, 
  Users, 
  RefreshCw,
  Zap,
  Sliders
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logoImg from '../../assets/images/exact_buy_sell_logo_1785342630427.jpg';

export const AdminTelegramManager: React.FC = () => {
  const { telegramConfig, updateTelegramConfig, toggleTelegramModal, themeConfig } = useApp();

  const [formData, setFormData] = useState({ 
    enabled: telegramConfig?.enabled ?? true,
    title: telegramConfig?.title || 'BUY SELL APP',
    subtitle: telegramConfig?.subtitle || 'Daily Income Daily Withdrawal',
    description: telegramConfig?.description || 'Join our official channel for daily loot deals & cashback rewards!',
    channelLink: telegramConfig?.channelLink || 'https://t.me/RohitTricksOfficial',
    supportLink: telegramConfig?.supportLink || 'https://t.me/RohitTricksSupport',
    buttonText: telegramConfig?.buttonText || 'Join Telegram Channel',
    memberCount: telegramConfig?.memberCount || '150,000+ Members',
    minDeposit: telegramConfig?.minDeposit || '₹100',
    minWithdraw: telegramConfig?.minWithdraw || '₹100'
  });

  const [saved, setSaved] = useState(false);

  const primaryColor = themeConfig?.primaryColor || '#0ea5e9';
  const gradientFrom = themeConfig?.gradientFrom || '#38bdf8';
  const gradientTo = themeConfig?.gradientTo || '#0284c7';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateTelegramConfig(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3500);
  };

  const handlePreviewPopup = () => {
    updateTelegramConfig(formData);
    toggleTelegramModal(true);
  };

  const handleResetDefaults = () => {
    const defaultData = {
      enabled: true,
      title: 'BUY SELL APP',
      subtitle: 'Daily Income Daily Withdrawal',
      description: 'Join our official channel for daily loot deals & cashback rewards!',
      channelLink: 'https://t.me/RohitTricksOfficial',
      supportLink: 'https://t.me/RohitTricksSupport',
      buttonText: 'Join Telegram Channel',
      memberCount: '150,000+ Members',
      minDeposit: '₹100',
      minWithdraw: '₹100'
    };
    setFormData(defaultData);
    updateTelegramConfig(defaultData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
              <Send className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white tracking-tight">
                  Telegram Admin Customization
                </h1>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold flex items-center gap-1 border ${
                  formData.enabled
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${formData.enabled ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
                  {formData.enabled ? 'Popup Active' : 'Disabled'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Customize titles, links, deposit limits, buttons & real-time preview of your Telegram community popup.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0 relative z-10">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="py-2.5 px-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center gap-1.5 border border-slate-700 transition-colors cursor-pointer"
            title="Reset to default settings"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handlePreviewPopup}
            className="py-2.5 px-5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-sky-600/25 transition-all cursor-pointer active:scale-95"
          >
            <Eye className="w-4 h-4" />
            <span>Test Live Popup</span>
          </button>
        </div>
      </div>

      {saved && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-2xl text-xs font-bold flex items-center justify-between shadow-lg"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>New Telegram Customization Saved & Live across all users!</span>
          </div>
          <span className="text-[10px] text-emerald-300/80 font-mono">Synced to Firebase</span>
        </motion.div>
      )}

      {/* Main Split Layout: Form Controls + Real-Time Live Card Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Form Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <form onSubmit={handleSubmit} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-5 text-xs text-white">
            
            {/* Enable/Disable Switch Card */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950 border border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${formData.enabled ? 'bg-sky-500/10 text-sky-400' : 'bg-slate-800 text-slate-500'}`}>
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-white">Auto Telegram Modal Popup</h3>
                  <p className="text-slate-400 text-[11px] mt-0.5">Show automatic modal when users enter the app</p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.enabled}
                  onChange={e => setFormData({ ...formData, enabled: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-12 h-6.5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500" />
              </label>
            </div>

            {/* Section 1: Modal Headers & Tagline */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2 pb-1 border-b border-slate-800">
                <Sliders className="w-4 h-4 text-sky-400" />
                <span className="font-extrabold text-slate-200 text-xs uppercase tracking-wider">Modal Header & Tagline</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Modal Title Header
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. BUY SELL APP"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Subtitle Tagline
                  </label>
                  <input
                    type="text"
                    value={formData.subtitle}
                    onChange={e => setFormData({ ...formData, subtitle: e.target.value })}
                    placeholder="e.g. Daily Income Daily Withdrawal"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sky-400 focus:outline-none focus:border-sky-500 font-bold"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Deposit & Withdrawal Financial Stats */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2 pb-1 border-b border-slate-800">
                <Wallet className="w-4 h-4 text-emerald-400" />
                <span className="font-extrabold text-slate-200 text-xs uppercase tracking-wider">Financial Highlights</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Minimum Deposit Display
                  </label>
                  <input
                    type="text"
                    value={formData.minDeposit}
                    onChange={e => setFormData({ ...formData, minDeposit: e.target.value })}
                    placeholder="e.g. ₹100 or Instant"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Minimum Withdraw Display
                  </label>
                  <input
                    type="text"
                    value={formData.minWithdraw}
                    onChange={e => setFormData({ ...formData, minWithdraw: e.target.value })}
                    placeholder="e.g. ₹100 or Instant UPI"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500 font-bold"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Telegram Links & Buttons */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2 pb-1 border-b border-slate-800">
                <Send className="w-4 h-4 text-sky-400" />
                <span className="font-extrabold text-slate-200 text-xs uppercase tracking-wider">Links & Button Labels</span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Telegram Channel URL
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.channelLink}
                    onChange={e => setFormData({ ...formData, channelLink: e.target.value })}
                    placeholder="https://t.me/RohitTricksOfficial"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sky-300 focus:outline-none focus:border-sky-500 font-mono text-[11px]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Admin Support Handle / Service URL
                  </label>
                  <input
                    type="text"
                    value={formData.supportLink}
                    onChange={e => setFormData({ ...formData, supportLink: e.target.value })}
                    placeholder="https://t.me/RohitTricksSupport"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sky-300 focus:outline-none focus:border-sky-500 font-mono text-[11px]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">
                      Action Button Text
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.buttonText}
                      onChange={e => setFormData({ ...formData, buttonText: e.target.value })}
                      placeholder="e.g. Join Telegram Channel"
                      className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1">
                      Community Member Count
                    </label>
                    <input
                      type="text"
                      value={formData.memberCount}
                      onChange={e => setFormData({ ...formData, memberCount: e.target.value })}
                      placeholder="e.g. 150,000+ Members"
                      className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500 font-bold"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-4 flex items-center justify-between border-t border-slate-800">
              <span className="text-[11px] text-slate-400 font-medium">
                Changes take effect instantly on all user devices.
              </span>

              <button
                type="submit"
                className="py-3 px-7 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-sky-600/30 cursor-pointer transition-all active:scale-95"
              >
                <Save className="w-4 h-4" />
                <span>Save New Telegram Customization</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Live Real-Time Interactive Card Preview (5 cols) */}
        <div className="lg:col-span-5 sticky top-20">
          <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="font-extrabold text-white text-xs">Live Interactive Preview</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 font-mono">
                Real-Time Render
              </span>
            </div>

            {/* Preview Card Frame */}
            <div className="relative w-full max-w-[320px] mx-auto bg-white rounded-[26px] p-5 text-slate-900 shadow-2xl border overflow-hidden transition-all my-2"
              style={{
                borderColor: `${primaryColor}50`,
                boxShadow: `0 20px 60px -8px ${primaryColor}30`
              }}
            >
              {/* Background Ambient Tint */}
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none z-0"
                style={{
                  background: `radial-gradient(circle at top left, ${gradientFrom}45, transparent 70%), radial-gradient(circle at bottom right, ${gradientTo}35, transparent 70%)`
                }}
              />

              <div className="relative z-10">
                {/* Logo Badge */}
                <div className="flex justify-center pt-1 pb-2">
                  <div 
                    className="relative w-15 h-15 rounded-2xl p-0.5 shadow-md flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }}
                  >
                    <img 
                      src={themeConfig?.logoUrl || logoImg} 
                      alt="BUY SELL APP Logo" 
                      className="w-full h-full object-cover rounded-[14px]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-lg font-black text-center text-slate-900 tracking-tight">
                  {formData.title || 'BUY SELL APP'}
                </h2>

                {/* Accent Line */}
                <div 
                  className="w-8 h-1 rounded-full mx-auto my-2" 
                  style={{ background: `linear-gradient(to right, ${gradientFrom}, ${gradientTo})` }}
                />

                {/* Subtitle */}
                <p 
                  className="font-extrabold text-xs text-center mb-2.5 tracking-wide"
                  style={{ color: primaryColor }}
                >
                  {formData.subtitle || 'Daily Income Daily Withdrawal'}
                </p>

                {/* Min Deposit & Withdraw Stats Card */}
                <div className="space-y-1 text-center my-2.5 py-2 px-3 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-slate-800 font-extrabold text-[11px]">
                    Minimum Deposit: <span className="font-black text-slate-950">{formData.minDeposit || '₹100'}</span>
                  </p>
                  <p className="text-slate-800 font-extrabold text-[11px]">
                    Minimum Withdraw: <span className="font-black text-slate-950">{formData.minWithdraw || '₹100'}</span>
                  </p>
                </div>

                {/* Member Badge if provided */}
                {formData.memberCount && (
                  <div className="flex justify-center my-1.5">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 flex items-center gap-1">
                      <Users className="w-3 h-3 text-sky-600" />
                      {formData.memberCount}
                    </span>
                  </div>
                )}

                {/* Action Button */}
                <button
                  type="button"
                  onClick={handlePreviewPopup}
                  className="w-full mt-2 py-3 px-4 rounded-xl text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all cursor-pointer border border-white/30"
                  style={{ 
                    background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
                    boxShadow: `0 8px 20px -4px ${primaryColor}50`
                  }}
                >
                  <Send className="w-3.5 h-3.5 fill-white/20 shrink-0" />
                  <span>{formData.buttonText || 'Join Telegram Channel'}</span>
                </button>
              </div>
            </div>

            <p className="text-[10px] text-center text-slate-400 font-medium">
              Click &quot;Test Live Popup&quot; to test full interactive popup on screen.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
