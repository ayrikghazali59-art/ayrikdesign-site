import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Info, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { GALLERY_CATEGORIES, type GalleryItem } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from './Logo';

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

/** Full-screen viewer with keyboard navigation, wrap-around prev/next and project details. */
export function Lightbox({ items, index, onClose, onIndexChange }: LightboxProps) {
  const { t, lang, isRTL } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const item = items[index];

  const onCloseRef = useRef(onClose);
  const onIndexChangeRef = useRef(onIndexChange);
  const latest = useRef({ index, count: items.length, isRTL });
  onCloseRef.current = onClose;
  onIndexChangeRef.current = onIndexChange;
  latest.current = { index, count: items.length, isRTL };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      const { index: currentIndex, count, isRTL: rtl } = latest.current;
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const forward = rtl ? -1 : 1;
      const delta = event.key === 'ArrowRight' ? forward : -forward;
      onIndexChangeRef.current((currentIndex + delta + count) % count);
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  if (!item) return null;

  const categoryLabel = GALLERY_CATEGORIES.find((category) => category.id === item.category)?.label[lang] ?? '';
  const title = item.title[lang];
  const description = item.description[lang];

  const goPrev = () => onIndexChange((index - 1 + items.length) % items.length);
  const goNext = () => onIndexChange((index + 1) % items.length);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="fixed inset-0 z-[90] flex flex-col overflow-hidden"
    >
      <button
        type="button"
        aria-label={t.gallery.close}
        onClick={onClose}
        tabIndex={-1}
        className="absolute inset-0 h-full w-full cursor-default bg-[#03040a]/92 backdrop-blur-2xl"
      />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 start-1/4 h-96 w-96 rounded-full bg-electric/15 blur-[120px]" />
        <div className="absolute -bottom-24 end-1/4 h-96 w-96 rounded-full bg-violetneon/15 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] shrink-0 items-center justify-between gap-4 px-4 py-4 md:px-8 md:py-5">
        <div className="flex items-center gap-4">
          <Logo size="sm" />
          <span className="hidden h-8 w-px bg-white/10 sm:block" aria-hidden="true" />
          <span className="hidden text-[0.7rem] font-semibold text-silver/50 sm:block">{t.gallery.eyebrow}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-latin text-xs font-semibold tracking-[0.18em] text-silver/60" dir="ltr">
            {String(index + 1).padStart(2, '0')} <span className="text-white/25">/</span> {String(items.length).padStart(2, '0')}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.gallery.close}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white transition-all duration-300 hover:border-electric-light/60 hover:bg-electric/20"
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1500px] flex-1 flex-col overflow-y-auto px-4 pb-6 md:px-8 lg:grid lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-8 lg:overflow-hidden lg:pb-8 xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="flex min-h-[34vh] flex-1 items-center justify-center py-2 lg:min-h-0 lg:py-0">
          <motion.img
            key={item.id}
            src={item.image}
            alt={`${title} — ${item.placeholder ? t.gallery.placeholder : 'AYRIKDESIGN'}`}
            width={item.aspect === 'portrait' ? 880 : 1184}
            height={item.aspect === 'portrait' ? 1172 : 880}
            draggable={false}
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[48vh] w-auto max-w-full rounded-2xl border border-white/10 object-contain shadow-[0_40px_100px_-30px_rgba(0,0,0,1)] md:max-h-[62vh] lg:max-h-[76vh]"
          />
        </div>

        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong mt-4 w-full shrink-0 rounded-[1.75rem] p-5 md:p-7 lg:my-auto lg:mt-0 lg:max-h-full lg:overflow-y-auto"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-electric-light/25 bg-electric/10 px-3 py-1.5 text-[0.7rem] font-semibold text-electric-light">
              <span className="h-1.5 w-1.5 rounded-full bg-electric-light" aria-hidden="true" />
              {categoryLabel}
            </span>
            {item.placeholder ? (
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[0.68rem] font-semibold text-silver/70">
                {t.gallery.placeholder}
              </span>
            ) : null}
          </div>

          <h3 className="mt-5 text-[1.55rem] font-extrabold leading-[1.5] text-white md:text-[1.8rem]">{title}</h3>
          <p className="mt-3 text-[0.9rem] leading-8 text-silver/70">{description}</p>

          {item.placeholder ? (
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3.5">
              <Info size={15} className="mt-1 shrink-0 text-electric-light/80" aria-hidden="true" />
              <p className="text-[0.76rem] leading-6 text-silver/60">{t.gallery.placeholderDetail}</p>
            </div>
          ) : null}

          <div className="mt-6 h-px w-full bg-gradient-to-r from-white/10 via-white/[0.04] to-transparent" />

          <div className="mt-5 flex items-center gap-2.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label={t.gallery.prev}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-[0.78rem] font-bold text-white transition-all duration-300 hover:border-electric-light/50 hover:bg-electric/15"
            >
              <ChevronRight size={16} className="chev-back" aria-hidden="true" />
              {t.gallery.prev}
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={t.gallery.next}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-[0.78rem] font-bold text-white transition-all duration-300 hover:border-electric-light/50 hover:bg-electric/15"
            >
              {t.gallery.next}
              <ChevronLeft size={16} className="chev-next" aria-hidden="true" />
            </button>
          </div>
        </motion.aside>
      </div>
    </motion.div>
  );
}
