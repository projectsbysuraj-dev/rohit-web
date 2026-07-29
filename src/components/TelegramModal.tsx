import React from 'react';
import { useApp } from '../context/AppContext';
import { Send, X, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logoImg from '../assets/images/exact_buy_sell_logo_1785342630427.jpg';

export const TelegramModal: React.FC = () => {
  const { showTelegramModal, toggleTelegramModal, telegramConfig, themeConfig } = useApp();

  if (!showTelegramModal) return null;

  const appTitle = telegramConfig?.title || 'Rohit Tricks';
  const rawLink = telegramConfig?.channelLink || telegramConfig?.supportLink || 'https://t.me/RohitTricksOfficial';
  const buttonText = telegramConfig?.buttonText || 'Join Channel';

  const gradientFrom = themeConfig?.gradientFrom || '#f59e0b';
  const gradientTo = themeConfig?.gradientTo || '#b45309';
  const primaryColor = themeConfig?.primaryColor || '#d97706';

  const handleJoinTelegram = () => {
    let link = rawLink;
    if (link && !link.startsWith('http://') && !link.startsWith('https://')) {
      if (link.startsWith('@')) {
        link = `https://t.me/${link.substring(1)}`;
      } else if (!link.startsWith('t.me/')) {
        link = `https://t.me/${link}`;
      } else {
        link = `https://${link}`;
      }
    }
    window.open(link, '_blank', 'noopener,noreferrer');
    toggleTelegramModal(false);
  };

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={() => toggleTelegramModal(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 320 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[310px] sm:max-w-[340px] bg-white rounded-[26px] p-5 text-slate-900 shadow-2xl overflow-hidden border"
          style={{
            borderColor: `${primaryColor}50`,
            boxShadow: `0 20px 60px -8px ${primaryColor}40, 0 0 35px 2px ${primaryColor}25`
          }}
        >
          {/* Subtle ambient tint background using admin theme colors */}
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none z-0"
            style={{
              background: `radial-gradient(circle at top left, ${gradientFrom}45, transparent 70%), radial-gradient(circle at bottom right, ${gradientTo}35, transparent 70%)`
            }}
          />

          {/* Top-left to bottom-right static diagonal glow accent border overlay */}
          <div 
            className="absolute inset-0 pointer-events-none z-0 opacity-40"
            style={{
              background: `linear-gradient(135deg, ${gradientFrom}60 0%, transparent 40%, transparent 60%, ${gradientTo}60 100%)`
            }}
          />

          {/* Top-left to bottom-right slow animated glowing light beam sweep using admin theme colors */}
          <motion.div
            initial={{ transform: 'translate3d(-120%, -120%, 0)' }}
            animate={{ transform: 'translate3d(120%, 120%, 0)' }}
            transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', repeatDelay: 0.8 }}
            className="absolute inset-0 w-[220%] h-[220%] pointer-events-none z-0"
            style={{
              background: `linear-gradient(135deg, transparent 30%, ${gradientFrom}40 42%, ${primaryColor}70 50%, ${gradientTo}40 58%, transparent 70%)`,
              filter: `drop-shadow(0 0 15px ${gradientFrom}) drop-shadow(0 0 25px ${primaryColor})`
            }}
          />

          {/* Content container elevated above shimmer background */}
          <div className="relative z-10">
            {/* Close Button Top Right */}
            <button
              type="button"
              onClick={() => toggleTelegramModal(false)}
              className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full bg-slate-100/90 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-all cursor-pointer z-20 shadow-sm"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Logo Badge */}
            <div className="flex justify-center pt-1 pb-2">
              <div 
                className="relative w-16 h-16 rounded-2xl p-0.5 shadow-md flex items-center justify-center"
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

            {/* App Title */}
            <h2 className="text-xl font-black text-center text-slate-900 tracking-tight">
              {appTitle}
            </h2>

            {/* Horizontal Accent Divider Bar in Admin Theme Color */}
            <div 
              className="w-8 h-1 rounded-full mx-auto my-2" 
              style={{ background: `linear-gradient(to right, ${gradientFrom}, ${gradientTo})` }}
            />

            {/* Subtitle */}
            <p 
              className="font-extrabold text-xs sm:text-sm text-center mb-2.5 tracking-wide"
              style={{ color: primaryColor }}
            >
              {telegramConfig?.subtitle || 'Daily Income Daily Withdrawal'}
            </p>

            {/* Deposit & Withdraw Stats */}
            <div className="space-y-1 text-center my-2.5 py-2 px-3 rounded-xl bg-slate-50/90 border border-slate-200/60 backdrop-blur-xs">
              <p className="text-slate-800 font-extrabold text-xs">
                Minimum Deposit: <span className="font-black text-slate-950">{telegramConfig?.minDeposit || '₹100'}</span>
              </p>
              <p className="text-slate-800 font-extrabold text-xs">
                Minimum Withdraw: <span className="font-black text-slate-950">{telegramConfig?.minWithdraw || '₹100'}</span>
              </p>
            </div>

            {/* Member Count Badge */}
            {telegramConfig?.memberCount && (
              <div className="flex justify-center my-1.5">
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 flex items-center gap-1">
                  <Users className="w-3 h-3 text-sky-600" />
                  {telegramConfig.memberCount}
                </span>
              </div>
            )}

            {/* Action Button using Admin Theme Colors & Top-Left to Bottom-Right Shimmer Light Effect */}
            <button
              type="button"
              onClick={handleJoinTelegram}
              className="relative w-full mt-2 py-3 px-5 rounded-xl text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all cursor-pointer overflow-hidden group border border-white/30"
              style={{ 
                background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
                boxShadow: `0 8px 20px -4px ${primaryColor}50`
              }}
            >
              {/* Top-left to bottom-right static diagonal sheen overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/20 pointer-events-none" />

              {/* Top-left to bottom-right animated light beam sweep */}
              <motion.div
                initial={{ x: '-100%', y: '-100%' }}
                animate={{ x: '100%', y: '100%' }}
                transition={{ repeat: Infinity, duration: 2.2, ease: 'linear', repeatDelay: 0.8 }}
                className="absolute inset-0 w-[200%] h-[200%] bg-gradient-to-br from-transparent via-black/10 to-transparent pointer-events-none transform -rotate-45"
              />

              <Send className="relative z-10 w-4 h-4 fill-white/20 shrink-0" />
              <span className="relative z-10 tracking-wide">{buttonText}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};



