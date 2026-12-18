import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Boxes, Check, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CrownIcon } from './Logo';
import { Reveal } from './Reveal';

const POINT_ICONS = [Sparkles, Check, Boxes];

export function About() {
  const { t, lang } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const floatY = useTransform(scrollYProgress, [0, 1], ['-14%', '14%']);
  const orbY = useTransform(scrollYProgress, [0, 1], ['30%', '-30%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-title"
      className="section overflow-hidden bg-ink-950"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -start-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-electric/10 blur-[130px]" />
        <div className="absolute -end-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-violetneon/10 blur-[120px]" />
        <div className="bg-grid absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_70%_50%,#000_5%,transparent_62%)]" />
      </div>

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Copy */}
        <div className="lg:col-span-6">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-electric-light shadow-[0_0_10px_2px_rgba(124,176,255,0.7)]" />
              {t.about.eyebrow}
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 id="about-title" className="section-title">
              {lang === 'fa' ? (
                <>
                  درباره{' '}
                  <span dir="ltr" className="text-gradient inline-block font-latin tracking-[-0.03em]">
                    AYRIKDESIGN
                  </span>
                </>
              ) : (
                <>
                  About{' '}
                  <span dir="ltr" className="text-gradient inline-block font-latin tracking-[-0.03em]">
                    AYRIKDESIGN
                  </span>
                </>
              )}
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 border-s-2 border-electric-light/45 ps-4 text-[0.98rem] leading-9 text-silver/80 md:text-[1.06rem] md:leading-10">
              {t.about.body}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="mt-5 text-[0.9rem] leading-8 text-silver/55">{t.about.body2}</p>
          </Reveal>

          <div className="mt-8 space-y-3.5">
            {t.about.points.map((point, index) => {
              const Icon = POINT_ICONS[index] ?? Check;
              return (
                <Reveal key={point.title} delay={0.26 + index * 0.07}>
                  <div className="group flex items-start gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 transition-colors duration-400 hover:border-electric-light/25 hover:bg-white/[0.045]">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-electric-light/20 bg-gradient-to-br from-electric/25 to-violetneon/20 text-electric-light transition-transform duration-400 group-hover:scale-105">
                      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[0.95rem] font-bold text-white">{point.title}</h3>
                      <p className="mt-1 text-[0.82rem] leading-7 text-silver/55">{point.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.3}>
            <dl className="mt-9 grid grid-cols-2 gap-5 border-t border-white/[0.08] pt-7 sm:grid-cols-4">
              {t.about.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="text-silver block text-[1.7rem] font-black leading-none tracking-tight md:text-[2rem]">
                      {stat.value}
                    </span>
                    <span className="mt-2 block text-[0.7rem] font-medium text-silver/45">{stat.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Visual */}
        <div className="relative lg:col-span-6">
          <Reveal delay={0.12} y={36}>
            <div className="relative mx-auto max-w-[580px] lg:py-8">
              {/* Halo and orbit rings */}
              <div className="absolute -inset-10 -z-10 rounded-full bg-[conic-gradient(from_120deg,rgba(59,130,255,0.28),rgba(139,92,246,0.24),transparent_55%,rgba(59,130,255,0.22))] opacity-60 blur-3xl" aria-hidden="true" />
              <div className="absolute -inset-4 -z-10 rounded-[2.6rem] border border-white/[0.05]" aria-hidden="true" />
              <svg
                viewBox="0 0 600 600"
                className="pointer-events-none absolute -inset-8 -z-10 hidden h-[calc(100%+4rem)] w-[calc(100%+4rem)] animate-spin-slow opacity-50 sm:block"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="about-orbit" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#60a5fa" stopOpacity="0.8" />
                    <stop offset="0.5" stopColor="#a78bfa" stopOpacity="0.15" />
                    <stop offset="1" stopColor="#60a5fa" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                <circle cx="300" cy="300" r="278" fill="none" stroke="url(#about-orbit)" strokeWidth="1" strokeDasharray="3 14" />
                <circle cx="300" cy="22" r="4" fill="#93c5fd" />
                <circle cx="560" cy="390" r="3" fill="#c4b5fd" />
              </svg>

              {/* Floating chrome orb */}
              <motion.div
                style={{ y: reduceMotion ? 0 : orbY }}
                className="absolute -end-3 -top-4 z-20 hidden sm:block md:-end-7 md:-top-5"
                aria-hidden="true"
              >
                <div className="relative">
                  <div className="orb h-20 w-20 md:h-24 md:w-24" />
                  <span className="absolute -end-2 -top-3 flex h-9 w-9 rotate-12 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-electric/60 to-violetneon/60 text-white shadow-glow-blue backdrop-blur-md">
                    <CrownIcon className="h-4 w-5" />
                  </span>
                </div>
              </motion.div>

              {/* Main image card */}
              <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.1] bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-2 shadow-[0_50px_120px_-40px_rgba(0,0,0,1)] backdrop-blur-xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] bg-ink-800">
                  <motion.img
                    src={`${import.meta.env.BASE_URL}images/about-studio.webp`}
                    alt={t.about.imageAlt}
                    width={1184}
                    height={880}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{ y: reduceMotion ? 0 : imageY, scale: 1.14 }}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04050a] via-transparent to-transparent opacity-90" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-electric/10 via-transparent to-violetneon/10 mix-blend-screen" />

                  <div className="absolute inset-x-4 bottom-4 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-xl">
                    <span className="h-8 w-1 rounded-full bg-gradient-to-b from-electric-light to-violetneon" aria-hidden="true" />
                    <span className="text-[0.78rem] font-semibold leading-6 text-silver/85">{t.about.frameCaption}</span>
                  </div>
                </div>
              </div>

              {/* Floating glass cards */}
              <motion.div
                style={{ y: reduceMotion ? 0 : floatY }}
                className="pointer-events-none absolute -start-1 top-10 z-20 sm:-start-6 md:-start-10"
              >
                <div className="glass-strong flex animate-floaty items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.95)]">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-electric-light/25 bg-gradient-to-br from-electric/35 to-violetneon/25 text-white">
                    <Boxes size={18} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[0.82rem] font-bold leading-5 text-white">{t.about.floatTop}</span>
                    <span className="text-[0.66rem] leading-5 text-silver/50">{t.about.floatTopSub}</span>
                  </span>
                </div>
              </motion.div>

              <motion.div
                style={{ y: reduceMotion ? 0 : floatY }}
                className="pointer-events-none absolute -bottom-5 -end-1 z-20 sm:-bottom-4 sm:-end-5 md:-end-8"
              >
                <div className="glass-strong flex animate-floaty items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.95)] [animation-delay:-2.2s]">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violetneon/30 bg-gradient-to-br from-violetneon/40 to-electric/20 text-white">
                    <Sparkles size={18} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[0.82rem] font-bold leading-5 text-white">{t.about.floatBottom}</span>
                    <span className="text-[0.66rem] leading-5 text-silver/50">{t.about.floatBottomSub}</span>
                  </span>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
