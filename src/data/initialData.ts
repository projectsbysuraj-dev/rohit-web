import { AppItem, User, ClaimActivity, TelegramConfig, AppNotification, ThemeConfig } from '../types';
import buySellBannerImg from '../assets/images/exact_welcome_banner_1785341261462.jpg';
import buySellLogoImg from '../assets/images/exact_buy_sell_logo_1785342630427.jpg';

export const INITIAL_APPS: AppItem[] = [
  // 1. LATEST APPLICATIONS
  {
    id: 'app-1',
    name: 'Angel One Pro',
    category: 'latest',
    categoryLabel: 'Latest Application',
    logo: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&auto=format&fit=crop&q=80',
    rewardAmount: 500,
    rewardType: 'Instant Account Cashback',
    shortDescription: 'Free demat account opening with ₹500 direct trading reward & zero brokerage for 30 days.',
    fullDescription: 'Angel One is one of India\'s leading retail stock broking houses. Complete instant Aadhaar e-KYC to get ₹500 welcome reward directly into your bank account on your first transaction.',
    referralUrl: 'https://angelone.in/referral?code=ROHITTRICKS500',
    status: 'published',
    rating: 4.9,
    totalClaims: 3840,
    requirements: ['Aadhaar Card with linked Mobile', 'PAN Card', 'Bank Account details'],
    eligibility: 'New Angel One Users Only',
    howItWorks: [
      'Click "Open Website" to launch the official Angel One link.',
      'Enter your mobile number and verify via Aadhaar OTP.',
      'Upload PAN details and bank account for instant verification.',
      'Execute your first trade (min ₹10) to unlock your ₹500 cashback reward!'
    ],
    estimatedTime: '3 - 5 Minutes',
    isFeatured: true,
    createdAt: '2026-07-20T10:00:00Z',
  },
  {
    id: 'app-2',
    name: 'IndMoney Global',
    category: 'latest',
    categoryLabel: 'Latest Application',
    logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&auto=format&fit=crop&q=80',
    rewardAmount: 350,
    rewardType: 'US Stock Free Share',
    shortDescription: 'Get ₹350 worth Apple / Google shares instantly on signing up and linking portfolio.',
    fullDescription: 'IndMoney lets you invest in US stocks and track all your financial investments in one clean dashboard. Earn ₹350 free stock rewards immediately.',
    referralUrl: 'https://indmoney.onelink.me/referral?code=ROHIT350',
    status: 'published',
    rating: 4.8,
    totalClaims: 2910,
    requirements: ['PAN Card', 'Aadhaar OTP', 'Active Bank Account'],
    eligibility: 'First-time IndMoney Registrations',
    howItWorks: [
      'Click "Open Website" to open IndMoney.',
      'Complete sign up using your primary phone number.',
      'Complete KYC verification within 2 minutes.',
      'Receive ₹350 worth of Apple / Amazon shares instantly!'
    ],
    estimatedTime: '2 - 4 Minutes',
    isFeatured: true,
    createdAt: '2026-07-21T11:30:00Z',
  },
  {
    id: 'app-3',
    name: 'Navi Digital Gold',
    category: 'latest',
    categoryLabel: 'Latest Application',
    logo: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=600&auto=format&fit=crop&q=80',
    rewardAmount: 250,
    rewardType: 'Digital Gold Bonus',
    shortDescription: 'Buy ₹1 Digital Gold & get ₹250 instant cashback directly in your UPI Bank.',
    fullDescription: 'Navi app provides instant digital gold and personal loans. Simply complete registration and buy ₹1 gold to claim your ₹250 flat cashback.',
    referralUrl: 'https://navi.com/referral?code=ROHITGOLD250',
    status: 'published',
    rating: 4.7,
    totalClaims: 4120,
    requirements: ['UPI App installed (PhonePe/GooglePay/Paytm)', 'PAN Card'],
    eligibility: 'All New Navi App Installers',
    howItWorks: [
      'Install Navi app via our special referral link.',
      'Enter phone number and complete quick KYC.',
      'Buy ₹1 worth Digital Gold using any UPI app.',
      'Get ₹250 flat cashback credited directly to your UPI ID!'
    ],
    estimatedTime: '2 Minutes',
    isFeatured: true,
    createdAt: '2026-07-22T08:15:00Z',
  },

  // 2. DAILY BUY SELL APPS
  {
    id: 'app-4',
    name: 'Groww Trader',
    category: 'daily',
    categoryLabel: 'Daily Buy Sell App',
    logo: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=600&auto=format&fit=crop&q=80',
    rewardAmount: 300,
    rewardType: 'Daily Trading Cashback',
    shortDescription: 'Buy or sell any stock worth ₹100 daily & unlock ₹300 direct wallet bonus.',
    fullDescription: 'Groww is India\'s fastest growing investment app for stocks, mutual funds, and F&O. Complete 1 simple buy/sell order to claim ₹300 cash.',
    referralUrl: 'https://groww.in/referral?code=ROHITGROWW300',
    status: 'published',
    rating: 4.9,
    totalClaims: 5600,
    requirements: ['PAN Card', 'Bank Passbook / Cancelled Cheque', 'Aadhaar OTP'],
    eligibility: 'New Groww Demat Registrations',
    howItWorks: [
      'Open Groww via referral link.',
      'Complete online paperless account setup.',
      'Add ₹100 and buy any stock or mutual fund.',
      'Claim ₹300 reward instantly transferred to bank.'
    ],
    estimatedTime: '4 - 5 Minutes',
    isFeatured: false,
    createdAt: '2026-07-18T14:20:00Z',
  },
  {
    id: 'app-5',
    name: 'Zerodha Kite',
    category: 'daily',
    categoryLabel: 'Daily Buy Sell App',
    logo: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=600&auto=format&fit=crop&q=80',
    rewardAmount: 400,
    rewardType: 'Reward Points & Cashback',
    shortDescription: 'Earn 300 Zerodha reward points + ₹400 cashback on first stock purchase.',
    fullDescription: 'Kite by Zerodha is India\'s largest stock broker. Enjoy ultra-fast stock and options trading with ₹400 bonus reward upon account activation.',
    referralUrl: 'https://zerodha.com/open-account?c=ROHITKITE400',
    status: 'published',
    rating: 4.9,
    totalClaims: 3100,
    requirements: ['Aadhaar Card', 'PAN Card', 'Bank Account'],
    eligibility: 'Users with valid Aadhaar linked mobile',
    howItWorks: [
      'Click link to land on Zerodha onboarding.',
      'Enter phone & verify Aadhaar OTP.',
      'Pay account fee & finish e-sign.',
      'Get ₹400 cashback transferred via Rohit Tricks claim verification.'
    ],
    estimatedTime: '5 Minutes',
    isFeatured: true,
    createdAt: '2026-07-19T09:00:00Z',
  },
  {
    id: 'app-6',
    name: 'Upstox Pro',
    category: 'daily',
    categoryLabel: 'Daily Buy Sell App',
    logo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80',
    rewardAmount: 450,
    rewardType: 'Trading Account Reward',
    shortDescription: 'Zero brokerage on delivery + ₹450 flat account opening reward.',
    fullDescription: 'Upstox backed by Ratan Tata provides top-tier charting and stock buy/sell tools. Register today to claim ₹450 cashback.',
    referralUrl: 'https://upstox.com/open-demat-account/?f=ROHIT450',
    status: 'published',
    rating: 4.8,
    totalClaims: 2800,
    requirements: ['PAN', 'Aadhaar Card', 'Cancelled Cheque photo'],
    eligibility: 'New Upstox accounts',
    howItWorks: [
      'Open Upstox website link.',
      'Verify mobile & email ID.',
      'Upload KYC documents.',
      'Claim ₹450 reward instantly!'
    ],
    estimatedTime: '4 Minutes',
    isFeatured: false,
    createdAt: '2026-07-20T16:45:00Z',
  },

  // 3. BONUS CLAIM ONLY
  {
    id: 'app-7',
    name: 'Fi Money Account',
    category: 'bonus',
    categoryLabel: 'Bonus Claim Only',
    logo: 'https://images.unsplash.com/photo-1556742049-0a6756223e74?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1556742049-0a6756223e74?w=600&auto=format&fit=crop&q=80',
    rewardAmount: 600,
    rewardType: 'Direct Bank Signup Bonus',
    shortDescription: 'Zero balance savings account + ₹600 cash bonus when you deposit ₹1,000.',
    fullDescription: 'Fi is a smart banking app with a Federal Bank savings account. Get a free Visa Debit card and ₹600 direct bonus deposited into your account.',
    referralUrl: 'https://fi.money/referral?code=ROHITFI600',
    status: 'published',
    rating: 4.9,
    totalClaims: 1950,
    requirements: ['PAN Card', 'Aadhaar OTP', 'Video KYC (2 mins)'],
    eligibility: 'Ages 18-45 with valid PAN',
    howItWorks: [
      'Download Fi app using our referral link.',
      'Complete instant 2-minute video KYC.',
      'Add ₹1,000 to your zero balance account (withdrawable anytime).',
      'Receive ₹600 bonus voucher & instant cash credit!'
    ],
    estimatedTime: '5 Minutes',
    isFeatured: true,
    createdAt: '2026-07-15T12:00:00Z',
  },
  {
    id: 'app-8',
    name: 'Bajaj Finserv UPI',
    category: 'bonus',
    categoryLabel: 'Bonus Claim Only',
    logo: 'https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=600&auto=format&fit=crop&q=80',
    rewardAmount: 150,
    rewardType: 'First Scan & Pay Cashback',
    shortDescription: 'Flat ₹150 cashback on your 1st scan & pay transaction of ₹50 or more.',
    fullDescription: 'Bajaj Pay UPI provides fast payments, loan approvals, and cashbacks. Make 1 UPI transfer to collect your ₹150 reward.',
    referralUrl: 'https://bajajfinserv.in/pay?ref=ROHIT150',
    status: 'published',
    rating: 4.6,
    totalClaims: 6400,
    requirements: ['Mobile registered with any Bank Account', 'UPI PIN'],
    eligibility: 'New Bajaj Pay Users',
    howItWorks: [
      'Install Bajaj Finserv app from link.',
      'Link your bank account via UPI.',
      'Scan any merchant QR code & pay ₹50.',
      'Flat ₹150 cashback credited within 10 minutes!'
    ],
    estimatedTime: '2 Minutes',
    isFeatured: false,
    createdAt: '2026-07-17T15:10:00Z',
  },
  {
    id: 'app-9',
    name: 'Paytm Money Mutual Funds',
    category: 'bonus',
    categoryLabel: 'Bonus Claim Only',
    logo: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=600&auto=format&fit=crop&q=80',
    rewardAmount: 200,
    rewardType: 'SIP Bonus Credit',
    shortDescription: 'Start a ₹100 SIP in direct mutual funds & claim ₹200 instant gift card.',
    fullDescription: 'Paytm Money provides zero commission direct mutual funds. Start your first SIP to earn ₹200 bonus reward.',
    referralUrl: 'https://paytmmoney.com/referral?code=ROHIT200',
    status: 'published',
    rating: 4.7,
    totalClaims: 3300,
    requirements: ['Paytm KYC Verified Account', 'PAN Card'],
    eligibility: 'First-time Paytm Money Users',
    howItWorks: [
      'Click link to download Paytm Money.',
      'Complete investment KYC.',
      'Start a SIP or lump sum investment of ₹100.',
      'Claim ₹200 instant voucher code.'
    ],
    estimatedTime: '3 Minutes',
    isFeatured: false,
    createdAt: '2026-07-23T10:00:00Z',
  }
];

export const INITIAL_USERS: User[] = [];

export const INITIAL_ACTIVITIES: ClaimActivity[] = [
  {
    id: 'act-101',
    userId: 'u-2',
    userName: 'Aman Sharma',
    appId: 'app-1',
    appName: 'Angel One Pro',
    appLogo: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=150&auto=format&fit=crop&q=80',
    rewardAmount: 500,
    status: 'completed',
    date: '2026-07-25 09:15 AM',
    transactionRef: 'RL-TXN-8821'
  },
  {
    id: 'act-102',
    userId: 'u-3',
    userName: 'Priya Verma',
    appId: 'app-2',
    appName: 'IndMoney Global',
    appLogo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=150&auto=format&fit=crop&q=80',
    rewardAmount: 350,
    status: 'completed',
    date: '2026-07-25 08:50 AM',
    transactionRef: 'RL-TXN-8820'
  },
  {
    id: 'act-103',
    userId: 'u-6',
    userName: 'Vikram Patel',
    appId: 'app-7',
    appName: 'Fi Money Account',
    appLogo: 'https://images.unsplash.com/photo-1556742049-0a6756223e74?w=150&auto=format&fit=crop&q=80',
    rewardAmount: 600,
    status: 'pending',
    date: '2026-07-25 08:10 AM',
    transactionRef: 'RL-TXN-8819'
  },
  {
    id: 'act-104',
    userId: 'u-2',
    userName: 'Aman Sharma',
    appId: 'app-3',
    appName: 'Navi Digital Gold',
    appLogo: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=150&auto=format&fit=crop&q=80',
    rewardAmount: 250,
    status: 'completed',
    date: '2026-07-24 07:30 PM',
    transactionRef: 'RL-TXN-8818'
  },
  {
    id: 'act-105',
    userId: 'u-5',
    userName: 'Neha Singh',
    appId: 'app-4',
    appName: 'Groww Trader',
    appLogo: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=150&auto=format&fit=crop&q=80',
    rewardAmount: 300,
    status: 'completed',
    date: '2026-07-24 05:12 PM',
    transactionRef: 'RL-TXN-8817'
  }
];

export const INITIAL_TELEGRAM_CONFIG: TelegramConfig = {
  enabled: true,
  title: 'Welcome To All Buy Sell Application + Upi Reward',
  description: 'UPI Rewards & Daily Loots',
  channelLink: 'https://t.me/RohitTricksOfficial',
  channelName: '@RohitTricksOfficial',
  supportLink: 'https://t.me/RohitTricksSupport',
  buttonText: 'Join Our Telegram Community',
  memberCount: '145,000+ Loot Members'
};

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'New High Reward App Added!',
    message: 'Angel One Pro now offers ₹500 instant cashback reward for new accounts.',
    type: 'reward',
    timestamp: '10 mins ago',
    read: false
  },
  {
    id: 'notif-2',
    title: 'Claim Approved',
    message: 'Your claim of ₹350 for IndMoney was approved and sent to your bank.',
    type: 'claim',
    timestamp: '1 hour ago',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Welcome to Rohit Tricks!',
    message: 'Start exploring top rated buy & sell apps to earn daily cashback bonuses.',
    type: 'system',
    timestamp: 'Yesterday',
    read: true
  }
];

export const INITIAL_THEME_CONFIG: ThemeConfig = {
  bgColor: '#f1f5f9',
  primaryColor: '#0ea5e9',
  gradientFrom: '#38bdf8',
  gradientTo: '#0ea5e9',
  presetName: 'Sky Blue',
  textColor: '#0f172a',
  cardBgColor: '#ffffff',
  registrationBannerUrl: buySellBannerImg,
  logoUrl: buySellLogoImg
};
