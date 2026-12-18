import { SERVICES, type Localized, type ServiceId } from '../config/site';

/**
 * Gallery data.
 * - To ADD a work: copy one object, give it a unique id and point `image` to a file in /public/images.
 * - To REMOVE a work: delete its object from this array.
 * - Every item here is a real AYRIKDESIGN design piece.
 * - Categories match the studio's 11 services from src/config/site.ts.
 */

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export type GalleryCategoryId = ServiceId;

export interface GalleryItem {
  id: string;
  category: GalleryCategoryId;
  title: Localized;
  description: Localized;
  image: string;
  /** Visual aspect used in the masonry grid. */
  aspect: 'portrait' | 'landscape';
  /** Short label shown on the card. */
  tag: Localized;
}

export const GALLERY_CATEGORIES: { id: 'all' | GalleryCategoryId; label: Localized }[] = [
  { id: 'all', label: { fa: 'همه کارها', en: 'All work' } },
  ...SERVICES.map((service) => ({ id: service.id, label: service.title })),
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'real-logo-barbershop-d',
    category: 'logo-pro',
    title: { fa: 'لوگوی آرایشگاه', en: 'Barbershop Logo' },
    description: {
      fa: 'لوگوی طلایی با حرف D، چهره مردانه، قیچی و تیغ؛ نشانه‌ای طراحی‌شده برای یک آرایشگاه.',
      en: 'A gold emblem with the letter D, a male profile, scissors and a straight razor, designed for a barbershop.',
    },
    image: asset('/images/work-logo-barbershop-d.webp'),
    aspect: 'landscape',
    tag: { fa: 'طراحی لوگو', en: 'Logo design' },
  },
  {
    id: 'real-brand-identity-ayrikdesign',
    category: 'logo-pro',
    title: { fa: 'هویت بصری AYRIKDESIGN', en: 'AYRIKDESIGN Brand Identity' },
    description: {
      fa: 'مجموعه هویت بصری AYRIKDESIGN شامل لوگو، کارت ویزیت، پوستر، عکس پروفایل و ماکت‌های ارائه برند.',
      en: 'The AYRIKDESIGN visual identity set: logo, business card, poster, profile picture and brand presentation mockups.',
    },
    image: asset('/images/work-brand-identity-ayrikdesign.webp'),
    aspect: 'landscape',
    tag: { fa: 'هویت بصری', en: 'Brand identity' },
  },
  {
    id: 'real-card-arash-rashidi',
    category: 'business-card',
    title: { fa: 'کارت ویزیت آرش رشیدی', en: 'Arash Rashidi Business Card' },
    description: {
      fa: 'کارت ویزیت دو رو با تم سرمه‌ای و طلایی برای آرش رشیدی، کارشناس ارشد روانشناسی.',
      en: 'A double-sided navy and gold business card for Arash Rashidi, psychology specialist.',
    },
    image: asset('/images/work-card-arash-rashidi.webp'),
    aspect: 'landscape',
    tag: { fa: 'کارت ویزیت', en: 'Business card' },
  },
  {
    id: 'real-profile-photo-portrait',
    category: 'profile-photo',
    title: { fa: 'عکس پروفایل', en: 'Profile Photo' },
    description: {
      fa: 'پرتره مردانه با نور گرم نارنجی و پس‌زمینه تیره؛ مناسب استفاده به‌عنوان عکس پروفایل.',
      en: 'A male portrait with warm orange rim light and a dark background, made for use as a profile picture.',
    },
    image: asset('/images/work-card-ghazali-math.webp'),
    aspect: 'landscape',
    tag: { fa: 'عکس پروفایل', en: 'Profile picture' },
  },
  {
    id: 'real-poster-cinematic-red',
    category: 'poster-banner',
    title: { fa: 'پوستر سینمایی مردانه', en: 'Cinematic Portrait Poster' },
    description: {
      fa: 'پوستر سینمایی با چند نمای پرتره از یک نفر، لباس رسمی و فضای دود قرمز.',
      en: 'A cinematic poster with several portraits of one person in formal wear and red smoke.',
    },
    image: asset('/images/work-poster-cinematic-red.webp'),
    aspect: 'portrait',
    tag: { fa: 'پوستر', en: 'Poster' },
  },
  {
    id: 'real-poster-design-beyond-limits',
    category: 'poster-banner',
    title: { fa: 'پوستر معرفی خدمات AYRIKDESIGN', en: 'AYRIKDESIGN Services Poster' },
    description: {
      fa: 'پوستر معرفی خدمات استودیو با شعار «طراحی فراتر از مرزها» و فهرست خدمات AYRIKDESIGN.',
      en: 'A services poster for AYRIKDESIGN with the “Design Beyond Limits” slogan and the studio service list.',
    },
    image: asset('/images/work-poster-design-beyond-limits.webp'),
    aspect: 'portrait',
    tag: { fa: 'پوستر', en: 'Poster' },
  },
  {
    id: 'real-poster-deadman',
    category: 'poster-banner',
    title: { fa: 'پوستر وسترن', en: 'Western Poster' },
    description: {
      fa: 'پوستر با حال‌وهوای وسترن، کاراکتر کلاه‌پوش و تیتر بزرگ AYRIK در فضای قرمز و مشکی.',
      en: 'A western-style poster with a hatted figure and a large AYRIK title in red and black.',
    },
    image: asset('/images/work-poster-deadman.webp'),
    aspect: 'landscape',
    tag: { fa: 'پوستر', en: 'Poster' },
  },
  {
    id: 'real-poster-gta-ayrik',
    category: 'poster-banner',
    title: { fa: 'پوستر شهری', en: 'Urban Poster' },
    description: {
      fa: 'پوستر با حال‌وهوای بازی‌های شهری، خودرو، شهر شبانه و تیتر AYRIK در فضای بنفش.',
      en: 'A poster with an urban game mood, a car, night-time city and the AYRIK title in purple.',
    },
    image: asset('/images/work-poster-gta-ayrik.webp'),
    aspect: 'landscape',
    tag: { fa: 'پوستر', en: 'Poster' },
  },
  {
    id: 'real-3d-cartoon-duo',
    category: 'ads-3d',
    title: { fa: 'پوستر کاراکترهای سه‌بعدی', en: '3D Character Poster' },
    description: {
      fa: 'پوستر دو کاراکتر کارتونی سه‌بعدی با لباس خیابانی و نور بنفش و آبی.',
      en: 'A poster of two 3D cartoon characters in street clothing with purple and blue lighting.',
    },
    image: asset('/images/work-3d-cartoon-duo.webp'),
    aspect: 'portrait',
    tag: { fa: 'طراحی سه‌بعدی', en: '3D design' },
  },
  {
    id: 'real-food-cocoa-pastry',
    category: 'food-ads',
    title: { fa: 'تبلیغ کاکائو و شیرینی', en: 'Cocoa Pastry Ad' },
    description: {
      fa: 'تبلیغ محصول کاکائویی با شکلات مذاب، شیر و بسته‌بندی محصول.',
      en: 'A cocoa pastry product ad with melted chocolate, milk splash and the product packaging.',
    },
    image: asset('/images/work-food-cocoa-pastry.webp'),
    aspect: 'landscape',
    tag: { fa: 'تبلیغ خوراکی', en: 'Food ad' },
  },
  {
    id: 'real-tech-telegram-ai-bot',
    category: 'tech-ads',
    title: { fa: 'پوستر تبلیغاتی ربات هوش مصنوعی', en: 'AI Bot Promotional Poster' },
    description: {
      fa: 'پوستر تبلیغاتی با کاراکتر هودی‌پوش، نور نئونی بنفش و معرفی امکانات یک ربات هوش مصنوعی تلگرامی.',
      en: 'A promotional poster with a hooded character, purple neon light and the features of a Telegram AI bot.',
    },
    image: asset('/images/work-poster-neon-cyber.webp'),
    aspect: 'portrait',
    tag: { fa: 'تبلیغ دیجیتال', en: 'Digital ad' },
  },
  {
    id: 'real-tech-smartphone-ad',
    category: 'tech-ads',
    title: { fa: 'پوستر تبلیغاتی گوشی هوشمند', en: 'Smartphone Ad Poster' },
    description: {
      fa: 'پوستر تبلیغاتی یک گوشی هوشمند با نمایش رنگ‌ها، مشخصات فنی و جعبه محصول.',
      en: 'A product ad poster for a smartphone showing its colours, specs and box.',
    },
    image: asset('/images/work-tech-ayrik-m12.webp'),
    aspect: 'landscape',
    tag: { fa: 'تبلیغ تکنولوژی', en: 'Tech ad' },
  },
];
