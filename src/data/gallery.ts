import type { Localized } from '../config/site';

/**
 * Gallery data.
 * - To ADD a work: copy one object, give it a unique id and point `image` to a file in /public/images.
 * - To REMOVE a work: delete its object from this array.
 * - Replace `placeholder: true` with `false` only when you add an authentic AYRIKDESIGN project.
 *
 * Every item currently has placeholder: true, and the UI labels it as a concept/experimental design.
 * These are NOT real client projects.
 */

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export type GalleryCategoryId =
  | 'logos'
  | 'posters'
  | 'luxury'
  | 'three-d'
  | 'conceptual'
  | 'tech'
  | 'food';

export interface GalleryItem {
  id: string;
  category: GalleryCategoryId;
  title: Localized;
  description: Localized;
  image: string;
  /** Visual aspect used in the masonry grid. */
  aspect: 'portrait' | 'landscape';
  /** Optional year / label shown in the lightbox. */
  tag: Localized;
  placeholder: boolean;
}

export const GALLERY_CATEGORIES: { id: 'all' | GalleryCategoryId; label: Localized }[] = [
  { id: 'all', label: { fa: 'همه آثار', en: 'All work' } },
  { id: 'logos', label: { fa: 'طراحی لوگو', en: 'Logo design' } },
  { id: 'posters', label: { fa: 'طراحی پوستر', en: 'Poster design' } },
  { id: 'luxury', label: { fa: 'تبلیغات لوکس', en: 'Luxury ads' } },
  { id: 'three-d', label: { fa: 'تبلیغات سه‌بعدی', en: '3D ads' } },
  { id: 'conceptual', label: { fa: 'تبلیغات مفهومی', en: 'Conceptual ads' } },
  { id: 'tech', label: { fa: 'تبلیغات تکنولوژی', en: 'Tech ads' } },
  { id: 'food', label: { fa: 'تبلیغات خوراکی و نوشیدنی', en: 'Food & drink ads' } },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'logo-chrome-a',
    category: 'logos',
    title: { fa: 'مونوگرام کرومی A', en: 'Chrome A Monogram' },
    description: {
      fa: 'بررسی فرم حرف A با متریال کروم مایع و نور آبی و بنفش؛ تمرینی برای ساخت نشانه‌ای مینیمال و قدرتمند.',
      en: 'A study of the letter A in liquid chrome under blue and violet light; an exercise in building a minimal, strong mark.',
    },
    image: asset('/images/gallery-logo-chrome.webp'),
    aspect: 'landscape',
    tag: { fa: 'مفهوم لوگو', en: 'Logo concept' },
    placeholder: true,
  },
  {
    id: 'logo-crown-emblem',
    category: 'logos',
    title: { fa: 'نشان تاج نقره‌ای', en: 'Silver Crown Emblem' },
    description: {
      fa: 'نشان تاج با وجوه تیز و بازتاب‌های فلزی؛ هم‌راستا با امضای بصری تاج در هویت AYRIKDESIGN.',
      en: 'A crown emblem with sharp facets and metallic reflections, echoing the crown signature in the AYRIKDESIGN identity.',
    },
    image: asset('/images/gallery-logo-crown.webp'),
    aspect: 'landscape',
    tag: { fa: 'مفهوم نشان', en: 'Emblem concept' },
    placeholder: true,
  },
  {
    id: 'poster-glass-orbit',
    category: 'posters',
    title: { fa: 'پوستر مدار شیشه‌ای', en: 'Glass Orbit Poster' },
    description: {
      fa: 'ترکیب کره کرومی، شیشه آبی و کمان‌های بنفش در قالب یک پوستر تجربی با گرافیک سوئیسی.',
      en: 'A chrome sphere, blue glass and violet arcs composed as an experimental poster with a Swiss graphic structure.',
    },
    image: asset('/images/gallery-poster-glass.webp'),
    aspect: 'portrait',
    tag: { fa: 'پوستر تجربی', en: 'Experimental poster' },
    placeholder: true,
  },
  {
    id: 'poster-typographic',
    category: 'posters',
    title: { fa: 'پوستر تایپوگرافیک', en: 'Typographic Poster' },
    description: {
      fa: 'فرم‌های حروف‌گونه درخشان روی کاغذ مشکی؛ تمرینی در کنتراست، ریتم و ترکیب‌بندی قطری.',
      en: 'Glowing letter-like forms on black paper; a study in contrast, rhythm and diagonal composition.',
    },
    image: asset('/images/gallery-poster-type.webp'),
    aspect: 'landscape',
    tag: { fa: 'پوستر تایپوگرافی', en: 'Type poster' },
    placeholder: true,
  },
  {
    id: 'luxury-perfume',
    category: 'luxury',
    title: { fa: 'تبلیغ عطر لاکچری', en: 'Luxury Perfume Ad' },
    description: {
      fa: 'بطری شیشه‌ای مشکی روی سکوی سنگ مرمر، با نور کناری آبی و بنفش و ذرات معلق؛ حس پرمیوم و سینمایی.',
      en: 'A black glass bottle on a marble podium with blue-violet rim light and drifting mist for a premium, cinematic feel.',
    },
    image: asset('/images/gallery-luxury-perfume.webp'),
    aspect: 'landscape',
    tag: { fa: 'تبلیغ محصول', en: 'Product ad' },
    placeholder: true,
  },
  {
    id: 'luxury-watch',
    category: 'luxury',
    title: { fa: 'تبلیغ ساعت لوکس', en: 'Luxury Watch Ad' },
    description: {
      fa: 'قاب کرومی و صفحه آبی ساعت در میان مسیرهای نور بنفش و بلورهای شیشه‌ای؛ نمایش جزئیات در بزرگ‌نمایی.',
      en: 'A chrome watch case and blue dial framed by violet light trails and glass crystals, built around close-up detail.',
    },
    image: asset('/images/gallery-luxury-watch.webp'),
    aspect: 'portrait',
    tag: { fa: 'تبلیغ لوکس', en: 'Luxury ad' },
    placeholder: true,
  },
  {
    id: 'three-d-shapes',
    category: 'three-d',
    title: { fa: 'ترکیب‌بندی اشکال سه‌بعدی', en: '3D Shape Composition' },
    description: {
      fa: 'مکعب شیشه‌ای، روبان کرومی و حلقه بنفش در یک صحنه شناور؛ تمرینی برای تبلیغات 2.5D و 3D.',
      en: 'A glass cube, chrome ribbon and violet torus in a floating scene; a study for 2.5D and 3D advertising.',
    },
    image: asset('/images/gallery-3d-shapes.webp'),
    aspect: 'landscape',
    tag: { fa: 'رندر سه‌بعدی', en: '3D render' },
    placeholder: true,
  },
  {
    id: 'three-d-sneaker',
    category: 'three-d',
    title: { fa: 'کتانی کرومی سه‌بعدی', en: 'Chrome Sneaker 3D' },
    description: {
      fa: 'کتانی آینده‌نگر از جنس فلز مایع که به قطعات هندسی تبدیل می‌شود؛ ایده‌ای برای تبلیغ محصولات ورزشی.',
      en: 'A futuristic sneaker in liquid metal breaking into geometric pieces; an idea for sportswear product ads.',
    },
    image: asset('/images/gallery-3d-sneaker.webp'),
    aspect: 'landscape',
    tag: { fa: 'مفهوم سه‌بعدی', en: '3D concept' },
    placeholder: true,
  },
  {
    id: 'conceptual-bulb',
    category: 'conceptual',
    title: { fa: 'ایده در حرکت', en: 'Idea in Motion' },
    description: {
      fa: 'لامپ شیشه‌ای با موج اقیانوس در دل آن؛ استعاره‌ای از ایده‌ای که زنده می‌شود و جریان پیدا می‌کند.',
      en: 'A glass light bulb holding an ocean wave; a metaphor for an idea that comes alive and starts to flow.',
    },
    image: asset('/images/gallery-concept-bulb.webp'),
    aspect: 'landscape',
    tag: { fa: 'تبلیغ مفهومی', en: 'Conceptual ad' },
    placeholder: true,
  },
  {
    id: 'conceptual-hourglass',
    category: 'conceptual',
    title: { fa: 'چرخه ایده', en: 'Cycle of Ideas' },
    description: {
      fa: 'شن‌های آبی در ساعت شنی به قطعات کرومی و ذرات نور تبدیل می‌شوند؛ روایتی از تبدیل ایده به فرم.',
      en: 'Blue sand in an hourglass turning into chrome shards and light particles; a story of ideas becoming form.',
    },
    image: asset('/images/gallery-concept-hourglass.webp'),
    aspect: 'portrait',
    tag: { fa: 'تبلیغ مفهومی', en: 'Conceptual ad' },
    placeholder: true,
  },
  {
    id: 'tech-headphones',
    category: 'tech',
    title: { fa: 'هدفون‌های آینده‌نگر', en: 'Futuristic Headphones' },
    description: {
      fa: 'هدفون مشکی مات روی سکوی نورانی با حلقه‌های موج صدا و نور نئونی آبی و بنفش.',
      en: 'Matte black headphones above a glowing plinth with sound-wave rings and blue-violet neon light.',
    },
    image: asset('/images/gallery-tech-headphones.webp'),
    aspect: 'landscape',
    tag: { fa: 'تبلیغ تکنولوژی', en: 'Tech ad' },
    placeholder: true,
  },
  {
    id: 'tech-phone',
    category: 'tech',
    title: { fa: 'نمایش واقعیت ترکیبی', en: 'Mixed Reality Showcase' },
    description: {
      fa: 'گوشی باریک با کره هولوگرافیک درخشان؛ تصویری از محصولی که تجربه‌ای فراتر از سخت‌افزار می‌فروشد.',
      en: 'A slim phone with a glowing holographic sphere; a visual for a product that sells an experience beyond hardware.',
    },
    image: asset('/images/gallery-tech-phone.webp'),
    aspect: 'landscape',
    tag: { fa: 'تبلیغ دیجیتال', en: 'Digital ad' },
    placeholder: true,
  },
  {
    id: 'food-burger',
    category: 'food',
    title: { fa: 'برگر دست‌ساز', en: 'Artisan Burger' },
    description: {
      fa: 'برگر آبدار در لحظه‌ای که سس و کنجد در هوا معلق می‌شوند؛ نور کناری برای برجسته‌کردن بافت غذا.',
      en: 'A juicy burger with sauce and sesame suspended mid-air; rim lighting brings out the food texture.',
    },
    image: asset('/images/gallery-food-burger.webp'),
    aspect: 'landscape',
    tag: { fa: 'تبلیغ خوراکی', en: 'Food ad' },
    placeholder: true,
  },
  {
    id: 'drink-coffee',
    category: 'food',
    title: { fa: 'نوشیدنی یخی امضایی', en: 'Signature Iced Drink' },
    description: {
      fa: 'نوشیدنی قهوه با موج خامه و یخ در حال سقوط؛ ترکیب رنگ گرم نوشیدنی با نور سرد نئونی.',
      en: 'An iced coffee drink with a cream swirl and falling ice; warm drink tones contrasted with cool neon light.',
    },
    image: asset('/images/gallery-drink-coffee.webp'),
    aspect: 'portrait',
    tag: { fa: 'تبلیغ نوشیدنی', en: 'Drink ad' },
    placeholder: true,
  },
];
