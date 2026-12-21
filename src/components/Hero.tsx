import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowLeft, Download, Images, Sparkles } from 'lucide-react';
import { ANDROID_APP } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import { AndroidIcon } from './AndroidIcon';
import { CrownIcon } from './Logo';

const HeroScene = lazy(() => import('./three/HeroScene'));

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.08 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

/** Lightweight gradient layer shown while the 3D scene loads or if WebGL is unavailable. */
function HeroBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute left-1/2 top-[22%] h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,255,0.35),transparent_65%)] blur-3xl md:h-[34rem] md:w-[34rem]" />
      <div className="absolute end-[8%] top-[14%] h-40 w-40 rounded-full bg-violetneon/25 blur-3xl" />
      <div className="absolute start-[6%] top-[46%] h-48 w-48 rounded-full bg-electric/20 blur-3xl" />
    </div>
  );
}

function Marquee({ items }: { items: string[] }) {
  return (
    <div className="marquee-mask overflow-hidden border-t border-white/[0.07] bg-[#04050a]/55 py-4 backdrop-blur-md" aria-hidden="true">
      <div className="marquee-track" dir="ltr">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center">
            {items.map((word, index) => (
              <span key={`${group}-${index}`} className="flex shrink-0 items-center">
                <span className="whitespace-nowrap px-5 text-[0.78rem] font-semibold text-silver/65 md:text-[0.86rem]">
                  {word}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gradient-to-br from-electric-light to-violetneon shadow-[0_0_12px_rgba(124,176,255,0.7)]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    setWebgl(supportsWebGL());
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label={t.hero.badge}
      className="bg-noise relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_18%,rgba(22,37,92,0.62),transparent_58%),radial-gradient(ellipse_at_85%_70%,rgba(76,29,149,0.28),transparent_55%),linear-gradient(180deg,#050711_0%,#04050a_78%)]" />
      <div className="bg-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_50%_38%,#000_5%,transparent_68%)]" />
      <div className="pointer-events-none absolute -start-40 top-1/4 -z-10 h-96 w-96 rounded-full bg-electric/10 blur-[110px]" />
      <div className="pointer-events-none absolute -end-32 top-10 -z-10 h-96 w-96 rounded-full bg-violetneon/15 blur-[110px]" />

      {/* 3D hero scene */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {webgl ? (
          <Suspense fallback={<HeroBackdrop />}>
            <HeroScene active={inView} />
          </Suspense>
        ) : (
          <HeroBackdrop />
        )}
      </div>

      {/* Soft floor gradient so the copy stays readable */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[46%] bg-gradient-to-t from-ink-950 via-ink-950/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-ink-950/70 to-transparent" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="container-x relative z-10 flex flex-1 flex-col items-center pb-8 pt-[6.4rem] text-center sm:pt-[7rem] md:pt-[7.4rem] lg:pt-[7.8rem]"
      >
        {/* Clear hybrid logo: a readable chrome wordmark floating over the 3D scene */}
        <motion.div variants={itemVariants} className="relative flex flex-col items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-14 -inset-y-6 -z-10 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(4,5,10,0.78),rgba(4,5,10,0.32)_55%,transparent_76%)] blur-2xl"
          />
          <CrownIcon className="relative h-8 w-16 shrink-0 drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)] sm:h-10 sm:w-20 md:h-12 md:w-24" />
          <span
            dir="ltr"
            aria-label="AYRIK"
            className="hero-wordmark relative mt-1.5 font-latin text-[clamp(3.6rem,13.5vw,9.6rem)] font-extrabold leading-[0.95] tracking-[0.06em] sm:mt-2"
          >
            AYRIK
          </span>
          <span
            dir="ltr"
            className="relative mt-2 font-latin text-[clamp(0.85rem,2.1vw,1.4rem)] font-bold leading-none tracking-[0.46em] ps-[0.46em] text-silver [text-shadow:0_2px_14px_rgba(0,0,0,0.8)] sm:mt-3"
          >
            DESIGN
          </span>
        </motion.div>

        <motion.div variants={itemVariants} className="eyebrow mt-6 !text-[0.68rem] sm:mt-7 sm:!text-[0.76rem]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric-light opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-light shadow-[0_0_10px_2px_rgba(124,176,255,0.8)]" />
          </span>
          {t.hero.badge}
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="mt-5 max-w-[1120px] text-balance text-[clamp(2.2rem,6vw,4.6rem)] font-black leading-[1.32] tracking-[-0.012em] text-white [text-shadow:0_8px_40px_rgba(0,0,0,0.55)] lg:leading-[1.28]"
        >
          {t.hero.titleTop}{' '}
          <span className="text-gradient relative inline-block">
            {t.hero.titleAccent}
            <span className="absolute -bottom-1 start-[8%] h-[2px] w-[84%] rounded-full bg-gradient-to-r from-transparent via-electric-light/70 to-transparent" />
          </span>
          {t.hero.titleRest ? <> {t.hero.titleRest}</> : null}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-5 max-w-3xl text-[0.95rem] leading-8 text-silver/75 sm:text-[1.02rem] md:mt-6 md:text-lg md:leading-9"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div variants={itemVariants} className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4 md:mt-9">
          <a href="#gallery" className="btn btn-primary group w-full sm:w-auto">
            <Images size={18} aria-hidden="true" />
            {t.hero.viewWork}
            <ArrowLeft size={17} className="arrow-go" aria-hidden="true" />
          </a>
          <a href="#order" className="btn btn-ghost group w-full sm:w-auto">
            <Sparkles size={17} className="text-electric-light" aria-hidden="true" />
            {t.hero.startOrder}
          </a>
          <a
            href={ANDROID_APP.url}
            download={ANDROID_APP.fileName}
            rel="noopener"
            className="btn btn-ghost group w-full border-emerald-400/30 sm:w-auto"
          >
            <AndroidIcon className="h-[1.1rem] w-[1.1rem] text-emerald-400" />
            {t.hero.androidApp}
            <Download size={16} className="text-emerald-400" aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[4.7rem] z-10 hidden flex-col items-center gap-1.5 text-silver/45 lg:flex" aria-hidden="true">
        <span className="text-[0.66rem] font-medium">{t.hero.scroll}</span>
        <span className="flex h-6 w-4 items-start justify-center rounded-full border border-white/20 p-1">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-electric-light shadow-[0_0_8px_rgba(124,176,255,0.9)]" />
        </span>
      </div>

      <div className="relative z-10 mt-auto">
        <Marquee items={t.hero.words} />
      </div>
    </section>
  );
}
