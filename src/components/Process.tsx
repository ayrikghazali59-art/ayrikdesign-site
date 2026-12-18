import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { FileText, MessagesSquare, MousePointerClick, PackageCheck, PenTool, Sparkles, type LucideIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { cn, formatIndex } from '../lib/utils';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const STEP_ICONS: LucideIcon[] = [MousePointerClick, FileText, MessagesSquare, PenTool, PackageCheck];

export function Process() {
  const { t, lang, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 72%', 'end 68%'],
  });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 95, damping: 26, restDelta: 0.001 });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = value <= 0 ? 0 : Math.min(4, Math.floor(value * 5));
    setActiveStep(next);
  });

  const steps = t.process.steps;

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-title"
      className="section relative overflow-hidden border-y border-white/[0.05] bg-[#050711]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_50%_40%,#000_5%,transparent_70%)]" />
        <div className="absolute start-1/2 top-1/2 h-[34rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(59,130,255,0.1),transparent_65%)]" />
      </div>

      <div className="container-x relative z-[2]">
        <SectionHeading
          id="process-title"
          eyebrow={t.process.eyebrow}
          title={
            <>
              {t.process.title} <span className="text-gradient">{t.process.titleAccent}</span>
            </>
          }
          subtitle={t.process.subtitle}
        />

        {/* Desktop: horizontal path */}
        <div className="relative mt-16 hidden lg:block">
          <div className="pointer-events-none absolute inset-x-[10%] top-[2.2rem] h-px bg-white/[0.09]" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            style={{ scaleX: lineProgress, transformOrigin: isRTL ? 'right' : 'left' }}
            className="pointer-events-none absolute inset-x-[10%] top-[calc(2.2rem-0.5px)] h-[2px] rounded-full bg-gradient-to-r from-electric via-violetneon to-electric-light shadow-[0_0_18px_rgba(96,165,250,0.75)]"
          />

          <ol className="relative grid grid-cols-5 gap-5">
            {steps.map((step, index) => {
              const Icon = STEP_ICONS[index] ?? MousePointerClick;
              const reached = index <= activeStep;
              return (
                <li key={step.title} className="flex flex-col items-center text-center">
                  <div
                    className={cn(
                      'relative z-10 flex h-[4.4rem] w-[4.4rem] items-center justify-center rounded-full border transition-all duration-700',
                      reached
                        ? 'border-electric-light/55 bg-gradient-to-br from-electric/40 via-[#101a3a] to-violetneon/40 text-white shadow-[0_0_38px_-8px_rgba(79,125,255,0.85)]'
                        : 'border-white/10 bg-[#0a0e1d] text-silver/45',
                    )}
                  >
                    <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                    <span className="absolute -end-1.5 -top-1.5 inline-flex h-7 min-w-[1.9rem] items-center justify-center rounded-full border border-white/15 bg-[#04050a] px-1.5 text-[0.66rem] font-bold text-electric-light">
                      {formatIndex(index + 1, lang)}
                    </span>
                  </div>

                  <Reveal delay={index * 0.06} className="w-full flex-1">
                    <div
                      className={cn(
                        'mt-7 flex h-full flex-col rounded-[1.4rem] border p-5 text-center backdrop-blur-md transition-all duration-700',
                        reached
                          ? 'border-electric-light/20 bg-white/[0.05] shadow-[0_24px_60px_-34px_rgba(59,130,255,0.7)]'
                          : 'border-white/[0.06] bg-white/[0.02]',
                      )}
                    >
                      <span className="text-[0.66rem] font-semibold tracking-wide text-electric-light/80">
                        {t.process.stepLabel} {formatIndex(index + 1, lang)}
                      </span>
                      <h3 className="mt-2 text-[1rem] font-extrabold leading-7 text-white">{step.title}</h3>
                      <p className="mt-2.5 text-[0.82rem] leading-6 text-silver/55">{step.desc}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile & tablet: vertical path */}
        <ol className="relative mt-12 lg:hidden">
          <div className="pointer-events-none absolute bottom-0 start-[2.2rem] top-[2.2rem] w-px bg-white/[0.09]" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineProgress, transformOrigin: 'top' }}
            className="pointer-events-none absolute bottom-0 start-[calc(2.2rem-0.5px)] top-[2.2rem] w-[2px] rounded-full bg-gradient-to-b from-electric via-violetneon to-electric-light shadow-[0_0_18px_rgba(96,165,250,0.75)]"
          />

          {steps.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? MousePointerClick;
            const reached = index <= activeStep;
            const isLast = index === steps.length - 1;
            return (
              <li key={step.title} className={cn('relative z-10 flex gap-4 md:gap-6', !isLast && 'pb-5 md:pb-6')}>
                <div className="relative flex w-[4.4rem] shrink-0 flex-col items-center">
                  <div
                    className={cn(
                      'relative z-10 flex h-[4.4rem] w-[4.4rem] items-center justify-center rounded-full border transition-all duration-700',
                      reached
                        ? 'border-electric-light/55 bg-gradient-to-br from-electric/40 via-[#101a3a] to-violetneon/40 text-white shadow-[0_0_34px_-8px_rgba(79,125,255,0.85)]'
                        : 'border-white/10 bg-[#0a0e1d] text-silver/45',
                    )}
                  >
                    <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                    <span className="absolute -end-1 -top-1 inline-flex h-6 min-w-[1.7rem] items-center justify-center rounded-full border border-white/15 bg-[#04050a] px-1.5 text-[0.62rem] font-bold text-electric-light">
                      {formatIndex(index + 1, lang)}
                    </span>
                  </div>
                  {isLast ? (
                    <span className="absolute bottom-0 top-[4.4rem] start-[calc(50%-6px)] w-3 bg-[#050711]" aria-hidden="true" />
                  ) : null}
                </div>

                <Reveal delay={0.04} y={20} className="min-w-0 flex-1 pb-1">
                  <div
                    className={cn(
                      'flex h-full flex-col rounded-[1.35rem] border p-5 backdrop-blur-md transition-all duration-700',
                      reached
                        ? 'border-electric-light/20 bg-white/[0.05] shadow-[0_24px_60px_-34px_rgba(59,130,255,0.7)]'
                        : 'border-white/[0.06] bg-white/[0.02]',
                    )}
                  >
                    <span className="text-[0.66rem] font-semibold tracking-wide text-electric-light/80">
                      {t.process.stepLabel} {formatIndex(index + 1, lang)}
                    </span>
                    <h3 className="mt-1.5 text-[1rem] font-extrabold leading-7 text-white">{step.title}</h3>
                    <p className="mt-2 text-[0.84rem] leading-7 text-silver/55">{step.desc}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-11 flex max-w-xl items-center justify-center gap-2 text-center text-xs leading-6 text-silver/45">
            <Sparkles size={14} className="shrink-0 text-electric-light/70" aria-hidden="true" />
            <span>{t.process.note}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
