import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from './Logo';

interface LoaderProps {
  onFinish: () => void;
}

/** First-load screen: silver AYRIK logo, crown, progress bar and studio line. */
export function Loader({ onFinish }: LoaderProps) {
  const { t, lang } = useLanguage();
  const [progress, setProgress] = useState(6);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  useEffect(() => {
    let fontsReady = false;
    let finished = false;
    const start = performance.now();
    let finishTimer = 0;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          fontsReady = true;
        })
        .catch(() => {
          fontsReady = true;
        });
    } else {
      fontsReady = true;
    }

    const interval = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const ready = (fontsReady && elapsed > 1550) || elapsed > 3600;

      if (ready) {
        if (finished) return;
        finished = true;
        window.clearInterval(interval);
        setProgress(100);
        finishTimer = window.setTimeout(() => onFinishRef.current(), 480);
      } else {
        setProgress((current) => Math.min(90, Math.max(current + 0.5, current + (92 - current) * 0.07)));
      }
    }, 48);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(finishTimer);
    };
  }, []);

  const percent = Math.round(progress);

  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(14px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#04050a]"
      role="status"
      aria-live="polite"
      aria-label={t.loader.preparing}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,255,0.2),transparent_65%)] blur-2xl" />
        <div className="absolute -bottom-40 -start-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22),transparent_65%)] blur-2xl" />
        <div className="absolute -top-32 -end-20 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,255,0.14),transparent_65%)] blur-2xl" />
        <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_10%,transparent_68%)]" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="relative mb-2 flex items-center justify-center">
          <span className="absolute h-[17rem] w-[17rem] rounded-full border border-white/[0.06] sm:h-[23rem] sm:w-[23rem]" />
          <span className="absolute h-[17rem] w-[17rem] animate-pulse-ring rounded-full border border-electric-light/25 sm:h-[23rem] sm:w-[23rem]" />
          <span className="absolute h-[13rem] w-[13rem] rounded-full border border-dashed border-violetneon/20 animate-spin-slow sm:h-[18rem] sm:w-[18rem]" />
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Logo size="xl" />
          </motion.div>
        </div>

        <p className="mt-5 max-w-xs text-[0.78rem] leading-6 text-silver/55 sm:text-sm">{t.loader.studio}</p>

        <div className="mt-9 w-56 sm:w-64">
          <div className="mb-3 flex items-center justify-between text-[0.68rem] text-silver/55">
            <span className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-electric-light" />
              {t.loader.preparing}
            </span>
            <span className="font-latin tabular-nums text-silver/80">{percent}%</span>
          </div>
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-electric via-violetneon to-electric-light shadow-[0_0_16px_rgba(96,165,250,0.9)] transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <span className="mt-10 font-latin text-[0.62rem] font-semibold tracking-[0.42em] text-white/25" dir="ltr">
          AYRIK<span className="text-electric-light/60">DESIGN</span>
          <span className="sr-only"> {lang === 'fa' ? 'استودیو طراحی' : 'design studio'}</span>
        </span>
      </div>
    </motion.div>
  );
}
