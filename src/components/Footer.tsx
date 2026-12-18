import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CHANNELS, SERVICES, SOCIALS, TELEGRAM_BOT, type ServiceId } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from './Logo';
import { SocialIcon } from './SocialIcon';

const QUICK_LINKS = [
  { id: 'home', key: 'home' },
  { id: 'services', key: 'services' },
  { id: 'gallery', key: 'gallery' },
  { id: 'about', key: 'about' },
  { id: 'process', key: 'process' },
  { id: 'order', key: 'order' },
] as const;

interface FooterProps {
  onSelectService: (id: ServiceId) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const { t, lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#03040a]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute start-1/2 top-0 h-[22rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(59,130,255,0.14),transparent_65%)]" />
        <div className="absolute -bottom-24 -start-20 h-72 w-72 rounded-full bg-violetneon/10 blur-[110px]" />
      </div>

      <div className="container-x relative z-10 pb-28 pt-16 md:pb-24">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="AYRIKDESIGN" className="inline-block transition-transform duration-300 hover:scale-[1.02]">
              <Logo size="md" />
            </a>
            <p className="mt-5 max-w-xs text-[0.84rem] leading-8 text-silver/55">{t.footer.tagline}</p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-electric-light/50 hover:bg-electric/15"
                >
                  <SocialIcon icon={social.icon} className="h-full w-full" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label={t.footer.quickLinks} className="lg:col-span-2">
            <h3 className="text-[0.86rem] font-extrabold text-white">{t.footer.quickLinks}</h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group inline-flex items-center gap-2 text-[0.82rem] text-silver/55 transition-colors duration-300 hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-electric-light/50 transition-all duration-300 group-hover:w-3 group-hover:bg-electric-light" aria-hidden="true" />
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.86rem] font-extrabold text-white">{t.footer.servicesTitle}</h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="text-start text-[0.82rem] leading-6 text-silver/55 transition-colors duration-300 hover:text-electric-light"
                  >
                    {service.title[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + channels */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.86rem] font-extrabold text-white">{t.footer.contactTitle}</h3>
            <ul className="mt-5 space-y-3">
              {SOCIALS.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 text-[0.82rem] text-silver/55 transition-colors duration-300 hover:text-white"
                  >
                    <SocialIcon icon={social.icon} className="h-[18px] w-[18px] shrink-0" />
                    <span className="text-[0.8rem]">{social.label[lang]}</span>
                    <span className="truncate text-[0.7rem] text-silver/35" dir="ltr">
                      {social.handle}
                    </span>
                    <ArrowUpRight size={12} className="ms-auto shrink-0 text-silver/25 transition-colors group-hover:text-electric-light" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={TELEGRAM_BOT.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 flex items-center gap-2.5 rounded-2xl border border-electric-light/25 bg-electric/[0.10] p-2.5 text-[0.8rem] font-bold text-white transition-colors duration-300 hover:border-electric-light/50 hover:bg-electric/[0.16]"
            >
              <SocialIcon icon="send" className="h-[18px] w-[18px] shrink-0" />
              <span>{t.footer.botLabel}</span>
              <ArrowUpRight
                size={12}
                className="ms-auto shrink-0 text-silver/40 transition-colors group-hover:text-electric-light"
                aria-hidden="true"
              />
            </a>

            <h3 className="mt-7 text-[0.86rem] font-extrabold text-white">{t.footer.channelsTitle}</h3>
            <ul className="mt-4 space-y-3">
              {CHANNELS.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[0.82rem] text-silver/55 transition-colors duration-300 hover:text-white"
                  >
                    <SocialIcon icon={channel.icon} className="h-[18px] w-[18px] shrink-0" />
                    <span className="text-[0.8rem]">{channel.name[lang]}</span>
                    <span className="truncate text-[0.7rem] text-silver/35" dir="ltr">
                      {channel.handle}
                    </span>
                    <ArrowUpRight size={12} className="ms-auto shrink-0 text-silver/25 transition-colors group-hover:text-electric-light" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Giant low-contrast wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-5 z-0 select-none overflow-hidden text-center font-latin text-[13.5vw] font-extrabold leading-none tracking-[-0.055em] text-white/[0.022]"
      >
        AYRIKDESIGN
      </div>

      <div className="relative z-10 border-t border-white/[0.06] bg-[#03040a]/60">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-center text-[0.72rem] leading-6 text-silver/40 sm:flex-row sm:text-start">
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span dir="ltr" className="font-latin">
              © {year} AYRIKDESIGN
            </span>
            <span className="text-silver/25" aria-hidden="true">
              —
            </span>
            <span>{t.footer.rights}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <Sparkles size={12} className="text-electric-light/60" aria-hidden="true" />
            {t.footer.made}
          </p>
        </div>
      </div>
    </footer>
  );
}
