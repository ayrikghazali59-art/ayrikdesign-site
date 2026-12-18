import type { CSSProperties } from 'react';
import {
  ArrowLeft,
  Boxes,
  Coffee,
  Cpu,
  CreditCard,
  Crown,
  Gem,
  Image as ImageIcon,
  Info,
  Lightbulb,
  PenLine,
  Sparkles,
  UserRound,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import { SERVICE_PRICES, SERVICES, type ServiceIconKey, type ServiceId } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import { cn, formatIndex, formatPrice } from '../lib/utils';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

const ICONS: Record<ServiceIconKey, LucideIcon> = {
  pen: PenLine,
  gem: Gem,
  card: CreditCard,
  user: UserRound,
  image: ImageIcon,
  menu: UtensilsCrossed,
  crown: Crown,
  cube: Boxes,
  lightbulb: Lightbulb,
  cpu: Cpu,
  coffee: Coffee,
};

interface ServicesProps {
  onSelectService: (id: ServiceId) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const { t, lang } = useLanguage();

  return (
    <section id="services" aria-labelledby="services-title" className="section overflow-hidden bg-ink-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute start-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="absolute -start-40 top-24 h-[26rem] w-[26rem] rounded-full bg-electric/10 blur-[120px]" />
        <div className="absolute -end-32 top-[32rem] h-[24rem] w-[24rem] rounded-full bg-violetneon/10 blur-[120px]" />
      </div>

      <div className="container-x relative">
        <SectionHeading
          id="services-title"
          eyebrow={t.services.eyebrow}
          title={
            <>
              {t.services.title} <span className="text-gradient">{t.services.titleAccent}</span>
            </>
          }
          subtitle={t.services.subtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon];
            const title = service.title[lang];
            const price = SERVICE_PRICES[service.id];
            return (
              <Reveal
                key={service.id}
                delay={(index % 3) * 0.07}
                className={cn('h-full', index >= 9 ? 'lg:col-span-3' : 'lg:col-span-2')}
              >
                <TiltCard
                  maxTilt={5}
                  className="service-card group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-gradient-to-b from-white/[0.06] via-white/[0.025] to-white/[0.012] p-6 shadow-card transition-colors duration-500 hover:border-electric-light/30 md:p-7"
                >
                  <div
                    className="pointer-events-none absolute -start-20 -top-24 h-52 w-52 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
                    style={{ backgroundColor: service.accent }}
                  />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-light/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="icon-tile transition-transform duration-500 group-hover:scale-[1.06] group-hover:-rotate-3"
                        style={{ '--glow': `${service.accent}a8` } as CSSProperties}
                      >
                        <Icon size={27} strokeWidth={1.65} className="text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]" aria-hidden="true" />
                        <span className="absolute -end-1 -top-1 h-2 w-2 rounded-full bg-white/80 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <span className="font-latin text-[0.68rem] font-semibold tracking-[0.28em] text-white/25">
                          {formatIndex(index + 1, 'en')}
                        </span>
                        {service.badge ? (
                          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-electric-light/25 bg-electric/10 px-2.5 py-1 text-[0.62rem] font-semibold text-electric-light">
                            <Sparkles size={10} aria-hidden="true" />
                            {service.badge[lang]}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <h3 className="mt-6 text-[1.18rem] font-extrabold leading-8 text-white md:text-[1.3rem]">
                      {title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[0.86rem] leading-7 text-silver/65">{service.description[lang]}</p>

                    <div className="mt-6 h-px w-full bg-gradient-to-r from-white/10 via-white/[0.05] to-transparent" />

                    <div className="mt-5 flex flex-wrap items-end justify-between gap-x-3 gap-y-4">
                      <div>
                        <span className="block text-[0.66rem] font-medium text-silver/45">{t.services.startingAt}</span>
                        <div className="mt-1 flex items-baseline gap-1.5">
                          <span className="text-[1.5rem] font-black leading-none tracking-tight text-white md:text-[1.65rem]">
                            {formatPrice(price, lang)}
                          </span>
                          <span className="text-[0.72rem] font-semibold text-silver/60">{t.services.currency}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        aria-label={`${t.services.order}: ${title}`}
                        className="group/btn inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-[0.76rem] font-bold text-white transition-all duration-300 hover:border-electric-light/60 hover:bg-electric/20 hover:shadow-[0_10px_26px_-12px_rgba(59,130,255,0.9)]"
                      >
                        {t.services.order}
                        <ArrowLeft size={14} className="arrow-go" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-9 flex max-w-2xl items-start justify-center gap-2 text-center text-xs leading-6 text-silver/50">
            <Info size={14} className="mt-1 shrink-0 text-electric-light/70" aria-hidden="true" />
            <span>{t.services.note}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
