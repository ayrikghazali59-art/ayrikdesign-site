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
      fa: 'مجموعه هویت بصری AYRIKDESIGN شامل لوگو، کارت ویزیت، پوستر و ماکت‌های ارائه برند.',
      en: 'The AYRIKDESIGN visual identity set: logo, business card, poster and brand presentation mockups.',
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
    id: 'real-profile-blue-mask',
    category: 'profile-photo',
    title: { fa: 'عکس پروفایل', en: 'Profile Picture' },
    description: {
      fa: 'عکس پروفایل با پرتره مردانه، ماسک مشکی با ترک نئونی آبی و فضای دود آبی؛ مناسب صفحه‌های شخصی و شبکه‌های اجتماعی.',
      en: 'A profile picture with a male portrait, a black mask with a glowing blue neon crack and blue smoke, made for personal pages and social media.',
    },
    image: asset('/images/work-profile-blue-mask.webp'),
    aspect: 'portrait',
    tag: { fa: 'عکس پروفایل', en: 'Profile picture' },
  },
];
