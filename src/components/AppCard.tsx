import React from 'react';
import { AppItem } from '../types';
import { useApp } from '../context/AppContext';
import { Gift } from 'lucide-react';
import { motion } from 'motion/react';
import { cleanImageUrl, formatDisplayAmount } from '../utils/imageUtils';
import bktBannerImg from '../assets/images/bkt_tires_banner_1785038054085.jpg';

interface AppCardProps {
  app: AppItem;
}

export const AppCard: React.FC<AppCardProps> = ({ app }) => {
  const { setSelectedAppForClaim, themeConfig } = useApp();

  // Determine card image from admin app uploaded logo or bannerUrl or fallback
  const uploadedImage = cleanImageUrl(app.logo) || cleanImageUrl(app.bannerUrl);
  const bannerSrc = uploadedImage || bktBannerImg;

  const primaryColor = themeConfig?.primaryColor || '#0ea5e9';
  const buttonGradient = {
    background: `linear-gradient(180deg, ${themeConfig?.gradientFrom || '#38bdf8'} 0%, ${themeConfig?.gradientTo || '#0ea5e9'} 100%)`
  };

  return (
    <motion.div
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className="rounded-2xl shadow-md border border-slate-200/90 overflow-hidden flex flex-col justify-between"
      style={{ backgroundColor: themeConfig?.cardBgColor || '#ffffff' }}
    >
      {/* Top Banner Graphic */}
      <div className="relative h-32 sm:h-36 w-full bg-slate-900 overflow-hidden flex items-end p-3">
        {/* Banner Background Image */}
        <img
          src={bannerSrc}
          alt={app.name}
          referrerPolicy="no-referrer"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            if (app.bannerUrl && target.src !== app.bannerUrl) {
              target.src = app.bannerUrl;
            } else if (target.src !== bktBannerImg) {
              target.src = bktBannerImg;
            }
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Product Title Overlay */}
        <div className="relative z-10">
          <h3 className="text-lg sm:text-xl font-black text-white tracking-tight drop-shadow-md">
            {app.name}
          </h3>
        </div>
      </div>

      {/* Product Details Grid */}
      <div className="p-3 space-y-1.5 text-xs sm:text-sm">
        {/* Row 1: Sign up bonus */}
        <div className="flex items-center justify-between text-slate-600 font-semibold">
          <span>Bonus</span>
          <span className="font-extrabold text-xs sm:text-sm" style={{ color: primaryColor }}>{formatDisplayAmount(app.signUpBonus, '20')}</span>
        </div>

        {/* Row 2: Minimum deposit */}
        <div className="flex items-center justify-between text-slate-600 font-semibold">
          <span>Min Deposit</span>
          <span className="font-extrabold text-slate-900 text-xs sm:text-sm">{formatDisplayAmount(app.minDeposit, '1980')}</span>
        </div>

        {/* Row 3: Minimum withdrawal */}
        <div className="flex items-center justify-between text-slate-600 font-semibold">
          <span>Min Withdrawal</span>
          <span className="font-extrabold text-slate-900 text-xs sm:text-sm">{formatDisplayAmount(app.minWithdrawal, '120')}</span>
        </div>

        {/* Row 4: Total earning */}
        <div className="flex items-center justify-between text-slate-600 font-semibold">
          <span>Total Earning</span>
          <span className="font-extrabold text-xs sm:text-sm" style={{ color: primaryColor }}>{formatDisplayAmount(app.totalEarning, '23760')}</span>
        </div>

        {/* Row 5: Rewards */}
        <div className="flex items-center justify-between text-slate-600 font-semibold border-t border-slate-100 pt-1.5 mt-1">
          <span className="font-bold text-slate-800">Reward</span>
          <span className="font-black text-sm sm:text-base" style={{ color: primaryColor }}>{formatDisplayAmount(app.rewardAmount, '350')}</span>
        </div>

        {/* Large 3D Pill Action Button */}
        <button
          onClick={() => setSelectedAppForClaim(app)}
          style={buttonGradient}
          className="w-full py-2.5 px-3.5 rounded-full text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md active:scale-95 group mt-2"
        >
          <Gift className="w-4 h-4 text-white shrink-0" />
          <span>Claim Now</span>
        </button>
      </div>
    </motion.div>
  );
};

