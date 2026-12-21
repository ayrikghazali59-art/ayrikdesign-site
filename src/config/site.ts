/**
 * AYRIKDESIGN — Central studio configuration.
 * Edit prices, services, social links and gallery category keys here.
 * UI translations live in src/i18n/translations.ts and gallery items in src/data/gallery.ts.
 */

export type Locale = 'fa' | 'en';
export type Localized = { fa: string; en: string };

export type ServiceId =
  | 'logo-simple'
  | 'logo-pro'
  | 'business-card'
  | 'profile-photo'
  | 'poster-banner'
  | 'restaurant-menu'
  | 'luxury-ads'
  | 'ads-3d'
  | 'conceptual-ads'
  | 'tech-ads'
  | 'food-ads';

/** Selection kept by the order form: a service id, "other", or nothing yet. */
export type OrderServiceSelection = ServiceId | 'other' | '';

/**
 * Central price list (Iranian Toman).
 * Change a number here and every price on the website updates automatically.
 */
export const SERVICE_PRICES: Record<ServiceId, number> = {
  'logo-simple': 1_500_000,
  'logo-pro': 2_500_000,
  'business-card': 700_000,
  'profile-photo': 250_000,
  'poster-banner': 1_200_000,
  'restaurant-menu': 1_200_000,
  'luxury-ads': 2_000_000,
  'ads-3d': 2_500_000,
  'conceptual-ads': 3_000_000,
  'tech-ads': 2_200_000,
  'food-ads': 2_200_000,
};

export type ServiceIconKey =
  | 'pen'
  | 'gem'
  | 'card'
  | 'user'
  | 'image'
  | 'menu'
  | 'crown'
  | 'cube'
  | 'lightbulb'
  | 'cpu'
  | 'coffee';

export interface ServiceDefinition {
  id: ServiceId;
  icon: ServiceIconKey;
  title: Localized;
  description: Localized;
  accent: string;
  badge?: Localized;
}

export const SERVICES: ServiceDefinition[] = [
  {
    id: 'logo-simple',
    icon: 'pen',
    accent: '#3b82ff',
    title: { fa: 'لوگوی ساده', en: 'Simple Logo' },
    description: {
      fa: 'طراحی لوگوی مینیمال و خوانا؛ مناسب شروع یک هویت بصری تمیز و ماندگار.',
      en: 'A clean, minimal and readable logo for a fresh, memorable visual identity.',
    },
  },
  {
    id: 'logo-pro',
    icon: 'gem',
    accent: '#8b5cf6',
    badge: { fa: 'پیشنهاد استودیو', en: 'Studio pick' },
    title: { fa: 'لوگوی حرفه‌ای', en: 'Professional Logo' },
    description: {
      fa: 'هویت بصری کامل با لوگوی اختصاصی، نسخه‌های رنگی و راهنمای استفاده.',
      en: 'A complete identity with a custom logo, colour variants and a usage guide.',
    },
  },
  {
    id: 'business-card',
    icon: 'card',
    accent: '#60a5fa',
    title: { fa: 'کارت ویزیت', en: 'Business Card' },
    description: {
      fa: 'طراحی دو رو با چیدمان حرفه‌ای، سلسله‌مراتب خوانا و آماده چاپ.',
      en: 'Double-sided layout with clear hierarchy, refined typography and print-ready files.',
    },
  },
  {
    id: 'profile-photo',
    icon: 'user',
    accent: '#a78bfa',
    title: { fa: 'عکس پروفایل', en: 'Profile Picture' },
    description: {
      fa: 'یک تصویر شاخص و جذاب برای شبکه‌های اجتماعی، متناسب با شخصیت برند شما.',
      en: 'A distinctive profile image for social media, shaped around your brand personality.',
    },
  },
  {
    id: 'poster-banner',
    icon: 'image',
    accent: '#3b82ff',
    title: { fa: 'پوستر و بنر تبلیغاتی', en: 'Poster & Ad Banner' },
    description: {
      fa: 'طراحی پوستر و بنر با ترکیب‌بندی قوی برای دیده‌شدن در نگاه اول.',
      en: 'Posters and banners with strong composition that catch the eye at first glance.',
    },
  },
  {
    id: 'restaurant-menu',
    icon: 'menu',
    accent: '#c084fc',
    title: { fa: 'منوی رستوران و کافه', en: 'Restaurant & Café Menu' },
    description: {
      fa: 'منوی خوانا و اشتها‌برانگیز با چیدمانی که انتخاب مشتری را آسان‌تر می‌کند.',
      en: 'Readable, appetising menus with a layout that makes choosing easier for guests.',
    },
  },
  {
    id: 'luxury-ads',
    icon: 'crown',
    accent: '#7c8cff',
    title: { fa: 'تبلیغات لوکس محصولات', en: 'Luxury Product Ads' },
    description: {
      fa: 'تصویرسازی تبلیغاتی لوکس با نورپردازی سینمایی برای محصولات پرمیوم.',
      en: 'Luxury advertising visuals with cinematic lighting for premium products.',
    },
  },
  {
    id: 'ads-3d',
    icon: 'cube',
    accent: '#8b5cf6',
    badge: { fa: 'امضای استودیو', en: 'Studio signature' },
    title: { fa: 'تبلیغات خلاقانه 2.5D و 3D', en: 'Creative 2.5D & 3D Ads' },
    description: {
      fa: 'صحنه‌های سه‌بعدی خلاقانه با متریال شیشه، کروم و نور نئونی.',
      en: 'Creative 3D scenes with glass and chrome materials under controlled neon light.',
    },
  },
  {
    id: 'conceptual-ads',
    icon: 'lightbulb',
    accent: '#818cf8',
    title: { fa: 'تبلیغات مفهومی محصولات', en: 'Conceptual Product Ads' },
    description: {
      fa: 'ایده‌های بصری مبتکرانه که پیام محصول شما را به شکلی به‌یادماندنی روایت می‌کنند.',
      en: 'Inventive visual ideas that tell your product story in a memorable way.',
    },
  },
  {
    id: 'tech-ads',
    icon: 'cpu',
    accent: '#38bdf8',
    title: { fa: 'تبلیغات محصولات تکنولوژی', en: 'Tech Product Ads' },
    description: {
      fa: 'کاور و تیزر بصری برای گجت‌ها و محصولات دیجیتال با حال‌وهوای آینده‌نگر.',
      en: 'Covers and visual spots for gadgets and digital products with a futuristic mood.',
    },
  },
  {
    id: 'food-ads',
    icon: 'coffee',
    accent: '#a855f7',
    title: { fa: 'تبلیغات خوراکی و نوشیدنی', en: 'Food & Drink Ads' },
    description: {
      fa: 'تصاویر اشتها‌برانگیز از غذا و نوشیدنی برای منو، شبکه‌های اجتماعی و کمپین‌ها.',
      en: 'Appetising food and drink visuals for menus, social media and campaigns.',
    },
  },
];

/** Available social and channel links. */
export const SOCIALS = [
  {
    id: 'instagram',
    name: 'Instagram',
    label: { fa: 'اینستاگرام', en: 'Instagram' },
    handle: '@ayri.kdesign08',
    url: 'https://www.instagram.com/ayri.kdesign08/',
    icon: 'instagram',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    label: { fa: 'تلگرام', en: 'Telegram' },
    handle: '@AyrikDsaeaing',
    url: 'https://t.me/AyrikDsaeaing',
    icon: 'send',
  },
  {
    id: 'rubika',
    name: 'Rubika',
    label: { fa: 'روبیکا', en: 'Rubika' },
    handle: 'rubika.ir/ayrik007',
    url: 'https://rubika.ir/ayrik007',
    icon: 'message',
  },
  {
    id: 'eitaa',
    name: 'Eitaa',
    label: { fa: 'ایتا', en: 'Eitaa' },
    handle: 'eitaa.com/ayrik008',
    url: 'https://eitaa.com/ayrik008',
    icon: 'messages',
  },
] as const;

/** Public channels where finished work is published. */
export const CHANNELS = [
  {
    id: 'telegram-channel',
    name: { fa: 'کانال تلگرام نمونه‌کارها', en: 'Telegram portfolio channel' },
    platform: 'Telegram Channel',
    handle: 't.me/ayrkdisaing',
    url: 'https://t.me/ayrkdisaing',
    icon: 'send',
  },
  {
    id: 'rubika-channel',
    name: { fa: 'کانال روبیکا نمونه‌کارها', en: 'Rubika portfolio channel' },
    platform: 'Rubika Channel',
    handle: 'rubika.ir/ayrikDseanig',
    url: 'https://rubika.ir/ayrikDseanig',
    icon: 'message',
  },
] as const;

/** AYRIKDESIGN Android app: this URL always serves the latest APK version. */
export const ANDROID_APP = {
  url: 'https://ayrikdesign.ayrikghazali59.workers.dev/AYRIKDESIGN.apk',
  fileName: 'AYRIKDESIGN.apk',
  version: '1.0.13',
} as const;

/** AYRIKDESIGN customer service bot on Telegram. */
export const TELEGRAM_BOT = {
  handle: '@Ayrikdesign_Ai_bot',
  url: 'https://t.me/Ayrikdesign_Ai_bot',
} as const;

export type Social = (typeof SOCIALS)[number];
export type Channel = (typeof CHANNELS)[number];
export type SocialIconKey = Social['icon'] | Channel['icon'];
