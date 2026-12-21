import { Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ANDROID_APP } from '../config/site';
import { AndroidIcon } from './AndroidIcon';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

/** Full download section for the AYRIKDESIGN Android app. */
export function AndroidApp() {
  const { t } = useLanguage();

  return (
    <section id="app" aria-labelledby="app-title" className="section bg-noise relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_20%,rgba(37,99,235,0.18),transparent_58%),radial-gradient(ellipse_at_82%_76%,rgba(168,85,247,0.16),transparent_56%)]" />
      <div className="container-x">
        <SectionHeading
          id="app-title"
          eyebrow={t.app.eyebrow}
          title={
            <>
              {t.app.title}{' '}
              <span className="text-gradient">{t.app.titleAccent}</span>
            </>
          }
          subtitle={t.app.subtitle}
        />

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-4xl md:mt-12">
          <div className="glass-strong relative overflow-hidden rounded-[1.8rem] p-6 sm:p-8 md:p-10">
            <div className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full bg-electric/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -start-16 h-56 w-56 rounded-full bg-violetneon/20 blur-3xl" />

            <div className="relative flex flex-col items-center gap-8 text-center md:flex-row md:items-center md:justify-between md:gap-10 md:text-start">
              {/* App identity tile */}
              <div className="flex flex-col items-center gap-4 md:flex-row md:items-center">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-[1.6rem] border border-white/15 bg-gradient-to-br from-[#2563eb] via-[#4f7dff] to-[#8b5cf6] shadow-[0_18px_44px_-16px_rgba(79,125,255,0.85),inset_0_1px_0_rgba(255,255,255,0.35)]">
                  <AndroidIcon className="h-14 w-14 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]" />
                </div>
                <div className="flex flex-col items-center md:items-start">
                  <span dir="ltr" className="font-latin text-xl font-extrabold tracking-[0.12em] text-white">
                    {t.app.cardTitle}
                  </span>
                  <span className="mt-1 text-sm font-semibold text-electric-light">{t.app.cardSub}</span>
                  <span className="mt-1.5 text-xs leading-6 text-silver/70">{t.app.cardNote}</span>
                </div>
              </div>

              {/* Download action */}
              <div className="flex w-full flex-col items-center gap-3 md:w-auto md:items-start">
                <a
                  href={ANDROID_APP.url}
                  download={ANDROID_APP.fileName}
                  rel="noopener"
                  className="btn btn-primary group w-full !whitespace-normal text-center sm:w-auto"
                >
                  <AndroidIcon className="h-[1.15rem] w-[1.15rem] shrink-0" />
                  {t.app.cta}
                  <Download size={17} aria-hidden="true" className="shrink-0" />
                </a>
                <div className="flex flex-col items-center gap-1 md:items-start">
                  <span className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-semibold text-silver/80">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
                      <AndroidIcon className="h-3.5 w-3.5 text-emerald-400" />
                      {t.app.note}
                    </span>
                    <span dir="ltr" className="font-latin text-[0.7rem] text-silver/50">
                      {ANDROID_APP.fileName}
                    </span>
                  </span>
                  <span className="text-[0.74rem] leading-6 text-silver/55">{t.app.installHint}</span>
                </div>
              </div>
            </div>

            <ul className="relative mt-8 flex flex-wrap items-center justify-center gap-2.5 border-t border-white/[0.07] pt-6 md:justify-start">
              {t.app.features.map((feature) => (
                <li
                  key={feature}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 text-xs font-semibold text-silver/80"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-electric-light shadow-[0_0_8px_2px_rgba(124,176,255,0.65)]" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
