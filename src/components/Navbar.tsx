import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Languages, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SOCIALS } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../lib/utils';
import { Logo } from './Logo';
import { SocialIcon } from './SocialIcon';

const NAV_ITEMS = [
  { id: 'home', key: 'home' },
  { id: 'services', key: 'services' },
  { id: 'gallery', key: 'gallery' },
  { id: 'about', key: 'about' },
  { id: 'process', key: 'process' },
  { id: 'order', key: 'order' },
] as const;

export function Navbar() {
  const { t, lang, isRTL, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('home');
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      const line = window.scrollY + window.innerHeight * 0.38;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= line) current = item.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Close the mobile menu if the viewport grows to the desktop layout.
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-electric focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
      >
        {t.nav.skip}
      </a>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress, transformOrigin: isRTL ? 'right' : 'left' }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] bg-gradient-to-r from-electric via-violetneon to-electric-light"
      />

      <header className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
        <div className="container-x">
          <nav
            aria-label="Main navigation"
            className={cn(
              'flex h-[3.9rem] items-center justify-between gap-2 rounded-[1.35rem] border px-2.5 transition-all duration-500 min-[380px]:gap-3 min-[380px]:px-3 md:h-[4.2rem] md:px-4',
              scrolled || open
                ? 'border-white/[0.1] bg-[#060812]/85 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.95)] backdrop-blur-2xl'
                : 'border-white/[0.07] bg-[#060812]/40 backdrop-blur-xl',
            )}
          >
            <a
              href="#home"
              onClick={closeMenu}
              aria-label={lang === 'fa' ? 'AYRIKDESIGN — خانه' : 'AYRIKDESIGN — home'}
              className="shrink-0 rounded-xl px-1 py-1 transition-transform duration-300 hover:scale-[1.03]"
            >
              <Logo size="sm" />
            </a>

            <ul className="hidden items-center gap-0.5 rounded-full border border-white/[0.06] bg-white/[0.025] p-1 lg:flex">
              {NAV_ITEMS.map((item) => {
                const label = t.nav[item.key];
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'relative inline-flex items-center rounded-full px-3.5 py-2 text-[0.82rem] font-semibold transition-colors duration-300 xl:px-4',
                        isActive ? 'text-white' : 'text-silver/65 hover:text-white',
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full border border-electric-light/25 bg-gradient-to-r from-electric/25 to-violetneon/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                        />
                      ) : null}
                      <span className="relative z-10 whitespace-nowrap">{label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={t.nav.language}
                title={t.nav.language}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 text-xs font-semibold text-silver/85 transition-all duration-300 hover:border-electric-light/50 hover:bg-electric/10 hover:text-white sm:h-10 sm:px-3"
              >
                <Languages size={14} aria-hidden="true" />
                <span className="font-latin">{lang === 'fa' ? 'EN' : 'FA'}</span>
              </button>

              <a href="#order" className="btn btn-primary hidden !min-h-[2.55rem] !px-5 !py-2 !text-[0.8rem] md:inline-flex">
                {t.nav.cta}
                <ArrowLeft size={15} className="arrow-go" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? t.nav.close : t.nav.menu}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-electric-light/50 hover:bg-electric/10 sm:h-10 sm:w-10 lg:hidden"
              >
                {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#04050a]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -top-24 start-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-electric/20 blur-[100px]" />
              <div className="absolute bottom-0 end-0 h-72 w-72 rounded-full bg-violetneon/20 blur-[100px]" />
            </div>

            <div className="container-x relative flex min-h-full flex-col pb-8 pt-28">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item, index) => {
                  const label = t.nav[item.key];
                  const isActive = active === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + index * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={closeMenu}
                        className={cn(
                          'flex items-center justify-between border-b border-white/[0.07] py-4 text-2xl font-extrabold transition-colors',
                          isActive ? 'text-white' : 'text-silver/70 hover:text-white',
                        )}
                      >
                        <span className="flex items-center gap-3">
                          {isActive ? (
                            <span className="h-1.5 w-1.5 rounded-full bg-electric-light shadow-[0_0_10px_2px_rgba(124,176,255,0.8)]" />
                          ) : null}
                          {label}
                        </span>
                        <span className="font-latin text-xs font-medium tracking-[0.2em] text-silver/35">
                          0{index + 1}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.45 }}
                className="mt-auto pt-8"
              >
                <a href="#order" onClick={closeMenu} className="btn btn-primary w-full">
                  {t.nav.cta}
                  <ArrowLeft size={17} className="arrow-go" aria-hidden="true" />
                </a>

                <div className="mt-6 flex items-center justify-center gap-3">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label[lang]}
                      title={social.label[lang]}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] p-3 transition-all hover:border-electric-light/50 hover:bg-electric/15"
                    >
                      <SocialIcon icon={social.icon} className="h-full w-full" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
