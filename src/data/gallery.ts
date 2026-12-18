import type { Localized } from '../config/site';

/**
 * Gallery data.
 * - To ADD a work: copy one object, give it a unique id and point `image` to a file in /public/images.
 * - To REMOVE a work: delete its object from this array.
 * - Replace `placeholder: true` with `false` only when you add an authentic AYRIKDESIGN project.
 *
 * Items with placeholder: false are real AYRIKDESIGN works (from Ayrik's own files).
 * Items with placeholder: true are concept/experimental designs, NOT real client projects.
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
    id: 'real-logo-barbershop-d',
    category: 'logos',
    title: { fa: 'لوگوی آرایشگاه D', en: 'Barbershop D Emblem' },
    description: {
      fa: 'لوگوی طلایی آرایشگاه با حرف D و چهره مردانه؛ طراحی‌شده برای برند BARBERSHOP.',
      en: 'A gold barbershop emblem with the letter D and a male profile, designed for the BARBERSHOP brand.',
    },
    image: asset('/images/work-logo-barbershop-d.webp'),
    aspect: 'landscape',
    tag: { fa: 'طراحی لوگو', en: 'Logo design' },
    placeholder: false,
  },
  {
    id: 'real-brand-identity-ayrikdesign',
    category: 'logos',
    title: { fa: 'هویت بصری AYRIKDESIGN', en: 'AYRIKDESIGN Brand Identity' },
    description: {
      fa: 'مجموعه هویت بصری AYRIKDESIGN شامل لوگو، کارت ویزیت، سربرگ و ماکت‌های ارائه برند.',
      en: 'The AYRIKDESIGN visual identity set: logo, business card, letterhead and brand presentation mockups.',
    },
    image: asset('/images/work-brand-identity-ayrikdesign.webp'),
    aspect: 'landscape',
    tag: { fa: 'هویت بصری', en: 'Brand identity' },
    placeholder: false,
  },
  {
    id: 'real-card-arash-rashidi',
    category: 'logos',
    title: { fa: 'کارت ویزیت آرش رشیدی', en: 'Arash Rashidi Business Card' },
    description: {
      fa: 'کارت ویزیت دو رو با تم سرمه‌ای و طلایی برای آرش رشیدی، کارشناس ارشد روانشناسی.',
      en: 'A double-sided navy and gold business card for Arash Rashidi, psychology specialist.',
    },
    image: asset('/images/work-card-arash-rashidi.webp'),
    aspect: 'landscape',
    tag: { fa: 'کارت ویزیت', en: 'Business card' },
    placeholder: false,
  },
  {
    id: 'real-card-ghazali-math',
    category: 'logos',
    title: { fa: 'کارت ویزیت مدرس ریاضی', en: 'Math Tutor Business Card' },
    description: {
      fa: 'کارت ویزیت دو رو با تم مشکی و طلایی برای مدرس ریاضی و فارسی مقطع ابتدایی.',
      en: 'A double-sided black and gold business card for an elementary math and Persian tutor.',
    },
    image: asset('/images/work-card-ghazali-math.webp'),
    aspect: 'landscape',
    tag: { fa: 'کارت ویزیت', en: 'Business card' },
    placeholder: false,
  },
  {
    id: 'real-poster-cinematic-red',
    category: 'posters',
    title: { fa: 'پوستر سینمایی AYRIKDESIGN', en: 'AYRIKDESIGN Cinematic Poster' },
    description: {
      fa: 'پوستر سینمایی با ترکیب‌بندی چند چهره و فضای قرمز و آتشین برای معرفی استودیو.',
      en: 'A cinematic poster with a multi-portrait composition and a red, fiery atmosphere for the studio.',
    },
    image: asset('/images/work-poster-cinematic-red.webp'),
    aspect: 'portrait',
    tag: { fa: 'پوستر', en: 'Poster' },
    placeholder: false,
  },
  {
    id: 'real-poster-neon-cyber',
    category: 'posters',
    title: { fa: 'پوستر خلاقیت نئونی', en: 'Neon Creativity Poster' },
    description: {
      fa: 'پوستر نئونی با کاراکتر هودی‌پوش و پیام «خلاقیت، ماجراجویی، تکرار» درباره خدمات طراحی.',
      en: 'A neon poster with a hooded character and the message “Creativity, Adventure, Repeat” about design services.',
    },
    image: asset('/images/work-poster-neon-cyber.webp'),
    aspect: 'portrait',
    tag: { fa: 'پوستر', en: 'Poster' },
    placeholder: false,
  },
  {
    id: 'real-poster-design-beyond-limits',
    category: 'posters',
    title: { fa: 'پوستر طراحی بی‌مرز', en: 'Design Beyond Limits Poster' },
    description: {
      fa: 'پوستر معرفی خدمات AYRIKDESIGN با شعار «طراحی فراتر از مرزها» و فهرست خدمات استودیو.',
      en: 'A services poster for AYRIKDESIGN with the “Design Beyond Limits” slogan and the studio service list.',
    },
    image: asset('/images/work-poster-design-beyond-limits.webp'),
    aspect: 'portrait',
    tag: { fa: 'پوستر', en: 'Poster' },
    placeholder: false,
  },
  {
    id: 'real-poster-deadman',
    category: 'posters',
    title: { fa: 'پوستر دِدمن', en: 'Deadman Poster' },
    description: {
      fa: 'پوستر وسترن با کاراکتر کلاه‌مخملی و تیتر AYRIK در فضای قرمز و مشکی.',
      en: 'A western-style poster with a hatted character and the AYRIK title in red and black.',
    },
    image: asset('/images/work-poster-deadman.webp'),
    aspect: 'landscape',
    tag: { fa: 'پوستر', en: 'Poster' },
    placeholder: false,
  },
  {
    id: 'real-poster-gta-ayrik',
    category: 'posters',
    title: { fa: 'پوستر شهری AYRIK', en: 'AYRIK City Poster' },
    description: {
      fa: 'پوستر با حال‌وهوای بازی‌های شهری و تیتر AYRIK در فضای بنفش شبانه.',
      en: 'A poster with an urban game vibe and the AYRIK title in a purple night scene.',
    },
    image: asset('/images/work-poster-gta-ayrik.webp'),
    aspect: 'landscape',
    tag: { fa: 'پوستر', en: 'Poster' },
    placeholder: false,
  },
  {
    id: 'real-3d-cartoon-duo',
    category: 'three-d',
    title: { fa: 'کاراکترهای سه‌بعدی', en: '3D Cartoon Duo' },
    description: {
      fa: 'پوستر دو کاراکتر کارتونی سه‌بعدی با استایل خیابانی و نور بنفش و آبی.',
      en: 'A poster of two 3D cartoon characters in street style with purple and blue lighting.',
    },
    image: asset('/images/work-3d-cartoon-duo.webp'),
    aspect: 'portrait',
    tag: { fa: 'طراحی سه‌بعدی', en: '3D design' },
    placeholder: false,
  },
  {
    id: 'real-food-cocoa-pastry',
    category: 'food',
    title: { fa: 'تبلیغ کاکائو به‌به', en: 'Beh-Beh Cocoa Ad' },
    description: {
      fa: 'تبلیغ محصول کاکائویی با شکلات مذاب و بسته‌بندی برند «به‌به».',
      en: 'A cocoa pastry product ad with melted chocolate and the Beh-Beh brand packaging.',
    },
    image: asset('/images/work-food-cocoa-pastry.webp'),
    aspect: 'landscape',
    tag: { fa: 'تبلیغ محصول', en: 'Product ad' },
    placeholder: false,
  },
  {
    id: 'real-tech-ayrik-m12',
    category: 'tech',
    title: { fa: 'تبلیغ گوشی Ayrik M12', en: 'Ayrik M12 Phone Ad' },
    description: {
      fa: 'پوستر تبلیغاتی گوشی Ayrik M12 با نمایش رنگ‌ها، مشخصات فنی و جعبه محصول.',
      en: 'A product ad poster for the Ayrik M12 phone showing colors, specs and the box.',
    },
    image: asset('/images/work-tech-ayrik-m12.webp'),
    aspect: 'landscape',
    tag: { fa: 'تبلیغ دیجیتال', en: 'Digital ad' },
    placeholder: false,
  },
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
