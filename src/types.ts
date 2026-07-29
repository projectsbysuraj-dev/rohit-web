export type AppCategory = 'latest' | 'daily' | 'bonus' | 'vip';

export interface AppItem {
  id: string;
  name: string;
  category: AppCategory;
  categoryLabel?: string;
  logo: string;
  bannerUrl?: string;
  rewardAmount: number | string; // e.g. 150, 350, "1%", "2%"
  rewardType?: string; // e.g. 'Instant Cashback', 'Bonus Claim', 'Trade Cashback'
  signUpBonus?: number | string; // e.g. 20, "1%"
  minDeposit?: number | string; // e.g. 525, "1980"
  minWithdrawal?: number | string; // e.g. 120, "120"
  totalEarning?: number | string; // e.g. 23760, "10%"
  shortDescription: string;
  fullDescription: string;
  referralUrl: string;
  status: 'published' | 'draft';
  rating: number | string; // e.g. 4.8
  totalClaims: number; // e.g. 1240
  requirements: string[]; // e.g. ['Aadhaar linked Mobile', 'PAN Card', 'Bank Account']
  eligibility: string; // e.g. 'New Users Only'
  howItWorks: string[]; // Step 1, Step 2, etc.
  estimatedTime: string; // e.g. '3-5 Minutes'
  isFeatured?: boolean;
  isVip?: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  status: 'active' | 'inactive' | 'blocked';
  registeredDate: string;
  lastLogin: string;
  totalEarned: number;
  claimsCount: number;
  avatar?: string;
  phone?: string;
  password?: string;
}

export interface ClaimActivity {
  id: string;
  userId: string;
  userName: string;
  appId: string;
  appName: string;
  appLogo: string;
  rewardAmount: number | string;
  status: 'completed' | 'pending' | 'rejected';
  date: string;
  transactionRef?: string;
}

export interface TelegramConfig {
  enabled: boolean;
  title: string;
  subtitle?: string;
  description?: string;
  channelLink: string;
  channelName?: string;
  supportLink?: string;
  buttonText: string;
  memberCount?: string;
  minDeposit?: string;
  minWithdraw?: string;
}

export interface ThemeConfig {
  bgColor: string;
  primaryColor: string;
  gradientFrom: string;
  gradientTo: string;
  presetName: string;
  textColor?: string;
  cardBgColor?: string;
  registrationBannerUrl?: string;
  registrationBgImageUrl?: string;
  logoUrl?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'claim' | 'user' | 'system' | 'reward';
  timestamp: string;
  read: boolean;
}

export interface AnalyticsStats {
  totalUsers: number;
  todayUsers: number;
  totalApps: number;
  claimsToday: number;
  revenueDistributed: number;
  activeUsersNow: number;
  completionRate: number;
}
