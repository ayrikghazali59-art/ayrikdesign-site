import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Maximize2, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryCategoryId } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import { cn, formatNumber } from '../lib/utils';
import { Lightbox } from './Lightbox';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

type FilterId = 'all' | GalleryCategoryId;

export function Gallery() {
  const { t, lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<FilterId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const counts = useMemo(() => {
    const map: Record<FilterId, number> = { all: GALLERY_ITEMS.length } as Record<FilterId, number>;
    for (const category of GALLERY_CATEGORIES) {
      if (category.id === 'all') continue;
      map[category.id] = GALLERY_ITEMS.filter((item) => item.category === category.id).length;
    }
    return map;
  }, []);

  const filtered = useMemo(
    () => (activeCategory === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === activeCategory)),
    [activeCategory],
  );

  const categoryLabel = (id: GalleryCategoryId) =>
    GALLERY_CATEGORIES.find((category) => category.id === id)?.label[lang] ?? '';

  const handleFilter = (category: FilterId) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="bg-noise section overflow-hidden border-y border-white/[0.05] bg-[#050711]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_50%_0%,#000_5%,transparent_60%)]" />
        <div className="absolute start-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(59,130,255,0.16),transparent_65%)]" />
        <div className="absolute -end-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-violetneon/10 blur-[120px]" />
      </div>

      <div className="container-x relative z-[2]">
        <SectionHeading
          id="gallery-title"
          eyebrow={t.gallery.eyebrow}
          title={
            <>
              {t.gallery.title} <span className="text-gradient">{t.gallery.titleAccent}</span>
            </>
          }
          subtitle={t.gallery.subtitle}
        />

        {/* Transparency note: every current image is a clearly labelled concept placeholder. */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-7 flex max-w-3xl items-start gap-3 rounded-2xl border border-electric-light/15 bg-electric/[0.055] px-4 py-4 text-start backdrop-blur-md md:px-5"
        >
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-electric-light/25 bg-electric/10 text-electric-light">
            <Sparkles size={14} aria-hidden="true" />
          </span>
          <p className="text-[0.78rem] leading-7 text-silver/65">
            <strong className="font-bold text-silver">{t.gallery.noteTitle}</strong> {t.gallery.note}
          </p>
        </motion.div>

        {/* Category filters */}
        <div
          role="group"
          aria-label={t.gallery.filterLabel}
          className="mt-9 flex flex-wrap justify-center gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleFilter(category.id)}
                aria-pressed={active}
                data-active={active}
                className="chip"
              >
                {category.label[lang]}
                <span className="font-latin text-[0.66rem] opacity-60">{formatNumber(counts[category.id] ?? 0, lang)}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 lg:mt-7">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
          <span className="flex shrink-0 items-center gap-2 text-[0.7rem] font-medium text-silver/45">
            <span className="font-latin font-bold text-silver/80">{formatNumber(filtered.length, lang)}</span>
            {t.gallery.totalLabel}
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
        </div>

        {filtered.length === 0 ? (
          <div className="glass mt-10 rounded-3xl px-6 py-16 text-center text-sm text-silver/60">{t.gallery.empty}</div>
        ) : (
          <div key={activeCategory} className="mt-6 columns-1 gap-5 sm:columns-2 lg:columns-3 xl:gap-6">
            {filtered.map((item, index) => {
              const title = item.title[lang];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.62, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-5 break-inside-avoid xl:mb-6"
                >
                  <TiltCard
                    maxTilt={5}
                    className="group relative overflow-hidden rounded-[1.45rem] border border-white/[0.08] bg-ink-800/70 shadow-card transition-colors duration-500 hover:border-electric-light/35"
                  >
                    <div className={cn('relative w-full overflow-hidden', item.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]')}>
                      <img
                        src={item.image}
                        alt={`${title}${item.placeholder ? ` — ${t.gallery.placeholder}` : ''}`}
                        width={item.aspect === 'portrait' ? 880 : 1184}
                        height={item.aspect === 'portrait' ? 1172 : 880}
                        loading={index < 3 ? 'eager' : 'lazy'}
                        decoding="async"
                        draggable={false}
                        className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.075]"
                      />

                      {/* Readability gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#04050a] via-[#04050a]/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95" />
                      {/* Subtle prism glow on hover */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-electric/25 via-transparent to-violetneon/25 opacity-0 mix-blend-screen transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="absolute inset-0 rounded-[1.45rem] ring-1 ring-inset ring-white/[0.06]" />

                      {/* Top badges */}
                      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
                        {item.placeholder ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[0.65rem] font-semibold text-silver/85 backdrop-blur-md">
                            <span className="h-1.5 w-1.5 rounded-full bg-electric-light shadow-[0_0_8px_rgba(124,176,255,0.9)]" aria-hidden="true" />
                            {t.gallery.placeholder}
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="inline-flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                          <Maximize2 size={15} aria-hidden="true" />
                        </span>
                      </div>

                      {/* Bottom info */}
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <span className="text-[0.68rem] font-semibold text-electric-light/90">{categoryLabel(item.category)}</span>
                        <h3 className="mt-1.5 text-[1.1rem] font-extrabold leading-7 text-white md:text-[1.2rem]">{title}</h3>
                        <div className="mt-2 flex items-center justify-between gap-3">
                          <span className="line-clamp-1 text-[0.76rem] leading-6 text-silver/55 transition-colors duration-300 group-hover:text-silver/80">
                            {item.tag[lang]}
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.72rem] font-bold text-white/80 transition-colors duration-300 group-hover:text-white">
                            {t.gallery.view}
                            <ArrowLeft size={13} className="arrow-go" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Accessible, keyboard-friendly click layer */}
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`${t.gallery.open}: ${title}`}
                      className="absolute inset-0 z-20 rounded-[1.45rem]"
                    >
                      <span className="sr-only">{t.gallery.open}</span>
                    </button>

                  </TiltCard>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && filtered[lightboxIndex] ? (
          <Lightbox
            key="lightbox"
            items={filtered}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onIndexChange={setLightboxIndex}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
