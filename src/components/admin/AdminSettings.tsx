import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, RefreshCw, Palette, ShieldCheck, CheckCircle2, KeyRound, Save, Sparkles, Check, Image as ImageIcon, Upload, Layout } from 'lucide-react';
import { ThemeConfig } from '../../types';

const SAMPLE_BANNERS = [
  { name: 'Buy Sell Default Banner', url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80' },
  { name: 'UPI & Cashback Loot', url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop&q=80' },
  { name: 'Trading & Growth', url: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&auto=format&fit=crop&q=80' },
  { name: 'Digital Gold Bonus', url: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=800&auto=format&fit=crop&q=80' }
];

const SAMPLE_BG_THEMES = [
  { name: 'Clean White Mesh', url: '' },
  { name: 'Abstract Light Glow', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80' },
  { name: 'Blue Tech Gradient', url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&auto=format&fit=crop&q=80' },
  { name: 'Soft Golden Sparkle', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1200&auto=format&fit=crop&q=80' }
];

const PRESET_THEMES: Array<ThemeConfig> = [
  {
    presetName: 'Sky Blue (Default)',
    bgColor: '#f1f5f9',
    primaryColor: '#0ea5e9',
    gradientFrom: '#38bdf8',
    gradientTo: '#0ea5e9',
    textColor: '#0f172a',
    cardBgColor: '#ffffff'
  },
  {
    presetName: 'Royal Blue',
    bgColor: '#eff6ff',
    primaryColor: '#2563eb',
    gradientFrom: '#60a5fa',
    gradientTo: '#1d4ed8',
    textColor: '#0f172a',
    cardBgColor: '#ffffff'
  },
  {
    presetName: 'Emerald Green',
    bgColor: '#f0fdf4',
    primaryColor: '#059669',
    gradientFrom: '#34d399',
    gradientTo: '#047857',
    textColor: '#0f172a',
    cardBgColor: '#ffffff'
  },
  {
    presetName: 'Purple Velvet',
    bgColor: '#faf5ff',
    primaryColor: '#7c3aed',
    gradientFrom: '#c084fc',
    gradientTo: '#6d28d9',
    textColor: '#0f172a',
    cardBgColor: '#ffffff'
  },
  {
    presetName: 'Rose Pink',
    bgColor: '#fff1f2',
    primaryColor: '#e11d48',
    gradientFrom: '#fb7185',
    gradientTo: '#be123c',
    textColor: '#0f172a',
    cardBgColor: '#ffffff'
  },
  {
    presetName: 'Sunset Orange',
    bgColor: '#fff7ed',
    primaryColor: '#ea580c',
    gradientFrom: '#fb923c',
    gradientTo: '#c2410c',
    textColor: '#0f172a',
    cardBgColor: '#ffffff'
  },
  {
    presetName: 'Amber Gold',
    bgColor: '#fffbeb',
    primaryColor: '#d97706',
    gradientFrom: '#fcd34d',
    gradientTo: '#b45309',
    textColor: '#0f172a',
    cardBgColor: '#ffffff'
  },
  {
    presetName: 'Midnight Dark',
    bgColor: '#0f172a',
    primaryColor: '#38bdf8',
    gradientFrom: '#0ea5e9',
    gradientTo: '#0284c7',
    textColor: '#f8fafc',
    cardBgColor: '#1e293b'
  }
];

export const AdminSettings: React.FC = () => {
  const { resetToDefaults, adminPassword, saveAdminPassword, themeConfig, updateThemeConfig } = useApp();
  const [resetMessage, setResetMessage] = useState(false);
  const [newPassword, setNewPassword] = useState(adminPassword || '12345');
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [themeSaved, setThemeSaved] = useState(false);

  // Local theme form state
  const [customTheme, setCustomTheme] = useState<ThemeConfig>(themeConfig || PRESET_THEMES[0]);

  useEffect(() => {
    if (adminPassword) {
      setNewPassword(adminPassword);
    }
  }, [adminPassword]);

  useEffect(() => {
    if (themeConfig) {
      setCustomTheme(themeConfig);
    }
  }, [themeConfig]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, targetField: 'registrationBannerUrl' | 'registrationBgImageUrl' | 'logoUrl') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          const newUrl = reader.result;
          setCustomTheme(prev => {
            const updated = { ...prev, [targetField]: newUrl };
            updateThemeConfig(updated);
            return updated;
          });
          setThemeSaved(true);
          setTimeout(() => setThemeSaved(false), 3000);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.trim()) {
      saveAdminPassword(newPassword.trim());
      setPasswordSaved(true);
      setTimeout(() => setPasswordSaved(false), 3000);
    }
  };

  const handleApplyPreset = (preset: ThemeConfig) => {
    setCustomTheme(preset);
    updateThemeConfig(preset);
    setThemeSaved(true);
    setTimeout(() => setThemeSaved(false), 3000);
  };

  const handleSaveCustomTheme = (e: React.FormEvent) => {
    e.preventDefault();
    updateThemeConfig(customTheme);
    setThemeSaved(true);
    setTimeout(() => setThemeSaved(false), 3000);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all applications, users, and settings to original factory defaults in Firebase?')) {
      resetToDefaults();
      setNewPassword('12345');
      setResetMessage(true);
      setTimeout(() => setResetMessage(false), 3000);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
          System Settings & Security
          <Settings className="w-5 h-5 text-[#FF8C00]" />
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Custom admin security password, user page theme colors, and system reset controls.
        </p>
      </div>

      {resetMessage && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-2xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>System successfully restored to default seed state!</span>
        </div>
      )}

      {/* USER PAGE COLOR THEME CUSTOMIZATION */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <Palette className="w-5 h-5 text-sky-400" />
              User Page Theme & Color Customization
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Change the User Page background color, primary buttons, and gradients live in Firebase.
            </p>
          </div>
          {themeSaved && (
            <div className="px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto">
              <Check className="w-4 h-4" />
              <span>Theme Live Save Ho Gaya!</span>
            </div>
          )}
        </div>

        {/* Preset Palettes */}
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2.5">
            Quick Preset Themes
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {PRESET_THEMES.map(preset => {
              const isActive = (customTheme.presetName === preset.presetName) ||
                               (customTheme.bgColor === preset.bgColor && customTheme.primaryColor === preset.primaryColor);
              return (
                <button
                  key={preset.presetName}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                    isActive 
                      ? 'border-sky-400 ring-2 ring-sky-400/40 bg-slate-800' 
                      : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-white group-hover:text-sky-300 transition-colors">
                      {preset.presetName}
                    </span>
                    {isActive && <Check className="w-3.5 h-3.5 text-sky-400" />}
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="w-5 h-5 rounded-md border border-white/20 shadow-xs" style={{ backgroundColor: preset.bgColor }} title="Page Background" />
                    <div className="w-5 h-5 rounded-md border border-white/20 shadow-xs" style={{ backgroundColor: preset.primaryColor }} title="Primary Accent" />
                    <div 
                      className="w-7 h-5 rounded-md border border-white/20 shadow-xs" 
                      style={{ background: `linear-gradient(to right, ${preset.gradientFrom}, ${preset.gradientTo})` }} 
                      title="Gradient"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Color Manual Picker */}
        <form onSubmit={handleSaveCustomTheme} className="space-y-4 pt-3 border-t border-slate-800">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
            Manual Custom Colors (HEX / Color Picker)
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* 1. Page Background Color */}
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 block">Page Background</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={customTheme.bgColor || '#f1f5f9'}
                  onChange={e => setCustomTheme(prev => ({ ...prev, bgColor: e.target.value, presetName: 'Custom' }))}
                  className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0 p-0"
                />
                <input
                  type="text"
                  value={customTheme.bgColor || '#f1f5f9'}
                  onChange={e => setCustomTheme(prev => ({ ...prev, bgColor: e.target.value, presetName: 'Custom' }))}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            {/* 2. Primary Accent Color */}
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 block">Primary Accent</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={customTheme.primaryColor || '#0ea5e9'}
                  onChange={e => setCustomTheme(prev => ({ ...prev, primaryColor: e.target.value, presetName: 'Custom' }))}
                  className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0 p-0"
                />
                <input
                  type="text"
                  value={customTheme.primaryColor || '#0ea5e9'}
                  onChange={e => setCustomTheme(prev => ({ ...prev, primaryColor: e.target.value, presetName: 'Custom' }))}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            {/* 3. Gradient Start */}
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 block">Gradient Start</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={customTheme.gradientFrom || '#38bdf8'}
                  onChange={e => setCustomTheme(prev => ({ ...prev, gradientFrom: e.target.value, presetName: 'Custom' }))}
                  className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0 p-0"
                />
                <input
                  type="text"
                  value={customTheme.gradientFrom || '#38bdf8'}
                  onChange={e => setCustomTheme(prev => ({ ...prev, gradientFrom: e.target.value, presetName: 'Custom' }))}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            {/* 4. Gradient End */}
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 block">Gradient End</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={customTheme.gradientTo || '#0ea5e9'}
                  onChange={e => setCustomTheme(prev => ({ ...prev, gradientTo: e.target.value, presetName: 'Custom' }))}
                  className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0 p-0"
                />
                <input
                  type="text"
                  value={customTheme.gradientTo || '#0ea5e9'}
                  onChange={e => setCustomTheme(prev => ({ ...prev, gradientTo: e.target.value, presetName: 'Custom' }))}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>
          </div>

          {/* REGISTRATION PAGE IMAGE & THEME SETTINGS */}
          <div className="pt-4 border-t border-slate-800 space-y-4">
            <div className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-amber-400" />
              <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider">
                Registration Page Banner & Theme Image
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 1. Registration Banner Image */}
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300">Registration Top Banner Image</label>
                  <span className="text-[10px] text-sky-400 font-semibold">Live Banner</span>
                </div>

                {/* Banner Preview */}
                <div className="w-full h-28 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center relative shadow-inner">
                  {customTheme.registrationBannerUrl ? (
                    <img 
                      src={customTheme.registrationBannerUrl} 
                      alt="Banner Preview" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-center p-2 text-slate-500">
                      <ImageIcon className="w-6 h-6 mx-auto mb-1 opacity-50" />
                      <span className="text-[10px]">Default Buy Sell App Banner Active</span>
                    </div>
                  )}
                </div>

                {/* Gallery File Upload Button */}
                <div className="flex items-center gap-2">
                  <label className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-500 hover:to-sky-400 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-all active:scale-[0.98]">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload From Gallery / Phone</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={e => handleFileUpload(e, 'registrationBannerUrl')}
                    />
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    value={customTheme.registrationBannerUrl || ''}
                    onChange={e => setCustomTheme(prev => ({ ...prev, registrationBannerUrl: e.target.value }))}
                    placeholder="Or paste image URL (https://...)"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-white placeholder:text-slate-600 focus:outline-none focus:border-sky-500"
                  />
                  {customTheme.registrationBannerUrl && (
                    <button
                      type="button"
                      onClick={() => setCustomTheme(prev => ({ ...prev, registrationBannerUrl: '' }))}
                      className="absolute right-2 top-1.5 text-[10px] text-rose-400 font-bold hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Quick Presets for Banner */}
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block mb-1">Quick Select Sample Banner:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {SAMPLE_BANNERS.map(b => (
                      <button
                        key={b.name}
                        type="button"
                        onClick={() => {
                          setCustomTheme(prev => {
                            const updated = { ...prev, registrationBannerUrl: b.url };
                            updateThemeConfig(updated);
                            return updated;
                          });
                          setThemeSaved(true);
                          setTimeout(() => setThemeSaved(false), 3000);
                        }}
                        className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-sky-500 text-[10px] text-slate-300 font-medium transition-colors cursor-pointer"
                      >
                        {b.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2. Registration Background Theme Image */}
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300">Registration Page Background Theme Image</label>
                  <span className="text-[10px] text-amber-400 font-semibold">Page Wallpaper</span>
                </div>

                {/* Background Image Preview */}
                <div className="w-full h-28 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center relative shadow-inner">
                  {customTheme.registrationBgImageUrl ? (
                    <img 
                      src={customTheme.registrationBgImageUrl} 
                      alt="Bg Preview" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-center p-2 text-slate-500">
                      <Layout className="w-6 h-6 mx-auto mb-1 opacity-50" />
                      <span className="text-[10px]">Clean Dynamic Ambient Glow Theme Active</span>
                    </div>
                  )}
                </div>

                {/* Gallery File Upload Button */}
                <div className="flex items-center gap-2">
                  <label className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-all active:scale-[0.98]">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload From Gallery / Phone</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={e => handleFileUpload(e, 'registrationBgImageUrl')}
                    />
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    value={customTheme.registrationBgImageUrl || ''}
                    onChange={e => setCustomTheme(prev => ({ ...prev, registrationBgImageUrl: e.target.value }))}
                    placeholder="Or paste background image URL (https://...)"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500"
                  />
                  {customTheme.registrationBgImageUrl && (
                    <button
                      type="button"
                      onClick={() => setCustomTheme(prev => ({ ...prev, registrationBgImageUrl: '' }))}
                      className="absolute right-2 top-1.5 text-[10px] text-rose-400 font-bold hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Quick Presets for Background */}
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block mb-1">Quick Select Background Theme:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {SAMPLE_BG_THEMES.map(bg => (
                      <button
                        key={bg.name}
                        type="button"
                        onClick={() => {
                          setCustomTheme(prev => {
                            const updated = { ...prev, registrationBgImageUrl: bg.url };
                            updateThemeConfig(updated);
                            return updated;
                          });
                          setThemeSaved(true);
                          setTimeout(() => setThemeSaved(false), 3000);
                        }}
                        className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-500 text-[10px] text-slate-300 font-medium transition-colors cursor-pointer"
                      >
                        {bg.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg cursor-pointer transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Save Theme & Images</span>
            </button>
          </div>
        </form>
      </div>

      {/* Admin Password Change Form */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white space-y-4">
        <h3 className="font-bold text-sm text-white flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-[#FF8C00]" />
          Change Admin Secret Password
        </h3>
        <p className="text-xs text-slate-400">
          Set a strong custom password for unlocking the Admin Panel on mobile or desktop.
        </p>

        {passwordSaved && (
          <div className="p-3 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Naya Admin Password successfully save ho gaya hai!</span>
          </div>
        )}

        <form onSubmit={handleSavePassword} className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center max-w-md">
          <input
            type="text"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            placeholder="Enter new admin password"
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-[#FF8C00]"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl btn-saffron-gradient text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer whitespace-nowrap"
          >
            <Save className="w-4 h-4" />
            <span>Save Password</span>
          </button>
        </form>
      </div>

      {/* Database Reset Section */}
      <div className="p-6 rounded-3xl bg-rose-950/40 border border-rose-900/50 text-white space-y-3">
        <h3 className="font-bold text-sm text-rose-300">Reset System State</h3>
        <p className="text-xs text-slate-400">
          Restore all default applications, user accounts, and clear custom edits to factory defaults.
        </p>

        <button
          onClick={handleReset}
          className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Restore Factory Seed Data</span>
        </button>
      </div>
    </div>
  );
};

