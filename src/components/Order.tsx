import { AlertCircle, ArrowUpRight, CheckCircle2, ChevronDown, Copy, Info, PenLine, Send, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from 'react';
import { CHANNELS, SERVICES, SOCIALS, TELEGRAM_BOT, type OrderServiceSelection } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import { buildOrderMessage, cn, copyToClipboard } from '../lib/utils';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { SocialIcon } from './SocialIcon';

interface OrderProps {
  selectedService: OrderServiceSelection;
  onServiceChange: (id: OrderServiceSelection) => void;
}

interface FormErrors {
  service?: string;
  name?: string;
  description?: string;
}

interface Notice {
  tone: 'success' | 'info' | 'error';
  text: string;
}

export function Order({ selectedService, onServiceChange }: OrderProps) {
  const { t, lang } = useLanguage();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [notice, setNotice] = useState<Notice | null>(null);

  // Clear status and validation messages when the language changes so no stale copy remains.
  useEffect(() => {
    setNotice(null);
    setErrors({});
  }, [lang]);

  const selectedServiceTitle = useMemo(() => {
    if (selectedService === 'other') return t.order.otherService;
    if (!selectedService) return '';
    return SERVICES.find((service) => service.id === selectedService)?.title[lang] ?? '';
  }, [selectedService, lang, t.order.otherService]);

  const message = useMemo(
    () =>
      buildOrderMessage({
        lang,
        name,
        serviceTitle: selectedServiceTitle,
        description,
        placeholders: {
          name: t.order.previewEmptyName,
          service: t.order.previewEmptyService,
          description: t.order.previewEmptyDesc,
        },
      }),
    [lang, name, selectedServiceTitle, description, t.order.previewEmptyName, t.order.previewEmptyService, t.order.previewEmptyDesc],
  );

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!selectedService) next.service = t.order.errors.service;
    if (name.trim().length < 2) next.name = t.order.errors.name;
    if (description.trim().length < 10) next.description = t.order.errors.desc;
    setErrors(next);

    const firstInvalid = next.service ? 'order-service' : next.name ? 'order-name' : next.description ? 'order-desc' : null;
    if (firstInvalid) {
      setNotice(null);
      window.requestAnimationFrame(() => {
        const field = document.getElementById(firstInvalid);
        field?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        field?.focus({ preventScroll: true });
      });
      return false;
    }
    return true;
  };

  const handleServiceChange = (value: string) => {
    onServiceChange(value as OrderServiceSelection);
    setErrors((current) => ({ ...current, service: undefined }));
    setNotice(null);
  };

  const handleCopy = async () => {
    if (!validate()) return;
    const ok = await copyToClipboard(message);
    setNotice({ tone: ok ? 'success' : 'error', text: ok ? t.order.copied : t.order.copyFailed });
  };

  const handlePlatform = async (url: string, platformName: string) => {
    if (!validate()) return;
    // Open the messenger page first so the browser treats it as part of the click.
    window.open(url, '_blank', 'noopener,noreferrer');
    const ok = await copyToClipboard(message);
    setNotice({
      tone: ok ? 'success' : 'info',
      text: (ok ? t.order.platformCopied : t.order.platformManual).replace('{platform}', platformName),
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void handleCopy();
  };

  return (
    <section id="order" aria-labelledby="order-title" className="section relative overflow-hidden bg-ink-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute start-1/2 top-0 h-px w-[82%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="absolute -start-32 top-20 h-[28rem] w-[28rem] rounded-full bg-electric/10 blur-[130px]" />
        <div className="absolute -end-28 bottom-10 h-[28rem] w-[28rem] rounded-full bg-violetneon/10 blur-[130px]" />
        <div className="bg-grid absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_50%_20%,#000_5%,transparent_65%)]" />
      </div>

      <div className="container-x relative z-[2]">
        <SectionHeading
          id="order-title"
          eyebrow={t.order.eyebrow}
          title={
            <>
              {t.order.title} <span className="text-gradient">{t.order.titleAccent}</span>
            </>
          }
          subtitle={t.order.subtitle}
        />

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Form card */}
          <Reveal className="lg:col-span-7" y={34}>
            <form
              noValidate
              onSubmit={handleSubmit}
              aria-label={t.order.formTitle}
              className="glass-strong relative overflow-hidden rounded-[2rem] p-5 shadow-[0_45px_120px_-45px_rgba(0,0,0,1)] md:p-8"
            >
              <div className="pointer-events-none absolute -end-16 -top-20 h-52 w-52 rounded-full bg-electric/25 blur-3xl" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-light/70 to-transparent" aria-hidden="true" />

              <div className="relative flex items-start gap-4">
                <span className="icon-tile !h-12 !w-12" style={{ '--glow': 'rgba(59,130,255,0.85)' } as CSSProperties}>
                  <PenLine size={21} strokeWidth={1.7} className="text-white" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[1.15rem] font-extrabold text-white md:text-[1.3rem]">{t.order.formTitle}</h3>
                  <p className="mt-1.5 text-[0.8rem] leading-7 text-silver/55">{t.order.formNote}</p>
                </div>
              </div>

              <div className="relative mt-7 space-y-5">
                <div>
                  <label htmlFor="order-service" className="mb-2 block text-[0.82rem] font-bold text-silver/85">
                    {t.order.serviceLabel}
                    <span className="ms-1 text-electric-light" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="order-service"
                      name="service"
                      value={selectedService}
                      onChange={(event) => handleServiceChange(event.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'order-service-error' : undefined}
                      className="field"
                    >
                      <option value="" disabled>
                        {t.order.servicePlaceholder}
                      </option>
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title[lang]}
                        </option>
                      ))}
                      <option value="other">{t.order.otherService}</option>
                    </select>
                    <ChevronDown
                      size={17}
                      className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-silver/50"
                      aria-hidden="true"
                    />
                  </div>
                  {errors.service ? (
                    <p id="order-service-error" className="mt-2 flex items-center gap-1.5 text-[0.75rem] text-red-300">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.service}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="order-name" className="mb-2 block text-[0.82rem] font-bold text-silver/85">
                    {t.order.nameLabel}
                    <span className="ms-1 text-electric-light" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="order-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setErrors((current) => ({ ...current, name: undefined }));
                      setNotice(null);
                    }}
                    placeholder={t.order.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'order-name-error' : undefined}
                    className="field"
                  />
                  {errors.name ? (
                    <p id="order-name-error" className="mt-2 flex items-center gap-1.5 text-[0.75rem] text-red-300">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label htmlFor="order-desc" className="block text-[0.82rem] font-bold text-silver/85">
                      {t.order.descLabel}
                      <span className="ms-1 text-electric-light" aria-hidden="true">*</span>
                    </label>
                    <span className="text-[0.66rem] text-silver/35">{description.trim().length} / 10+</span>
                  </div>
                  <textarea
                    id="order-desc"
                    name="description"
                    rows={4}
                    value={description}
                    onChange={(event) => {
                      setDescription(event.target.value);
                      setErrors((current) => ({ ...current, description: undefined }));
                      setNotice(null);
                    }}
                    placeholder={t.order.descPlaceholder}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'order-desc-error' : undefined}
                    className="field"
                  />
                  {errors.description ? (
                    <p id="order-desc-error" className="mt-2 flex items-center gap-1.5 text-[0.75rem] text-red-300">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.description}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Live preview of the message that will be copied */}
              <div className="relative mt-7">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[0.8rem] font-bold text-silver/85">
                    <Sparkles size={14} className="text-electric-light" aria-hidden="true" />
                    {t.order.previewTitle}
                  </span>
                  <span className="text-[0.66rem] text-silver/35">{t.order.previewHint}</span>
                </div>
                <pre
                  dir="auto"
                  className="hide-scrollbar max-h-60 overflow-y-auto whitespace-pre-wrap break-words rounded-2xl border border-white/[0.08] bg-[#03050c]/80 p-4 font-sans text-[0.82rem] leading-7 text-silver/75"
                >
                  {message}
                </pre>
              </div>

              <div className="relative mt-5">
                <button type="submit" className="btn btn-primary group w-full">
                  <Copy size={17} aria-hidden="true" />
                  {t.order.copy}
                </button>

                <div role="status" aria-live="polite" className="min-h-0">
                  {notice ? (
                    <p
                      className={cn(
                        'mt-4 flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-[0.8rem] leading-7',
                        notice.tone === 'success' && 'border-emerald-300/20 bg-emerald-400/[0.07] text-emerald-100/90',
                        notice.tone === 'info' && 'border-electric-light/20 bg-electric/[0.08] text-silver/80',
                        notice.tone === 'error' && 'border-red-300/25 bg-red-400/[0.07] text-red-100/90',
                      )}
                    >
                      {notice.tone === 'success' ? (
                        <CheckCircle2 size={16} className="mt-1 shrink-0 text-emerald-300" aria-hidden="true" />
                      ) : notice.tone === 'error' ? (
                        <AlertCircle size={16} className="mt-1 shrink-0 text-red-300" aria-hidden="true" />
                      ) : (
                        <Info size={16} className="mt-1 shrink-0 text-electric-light" aria-hidden="true" />
                      )}
                      <span>{notice.text}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="relative mt-6 h-px w-full bg-gradient-to-r from-white/10 via-white/[0.05] to-transparent" />

              <div className="relative mt-6">
                <h4 className="flex items-center gap-2 text-[0.9rem] font-extrabold text-white">
                  <Send size={15} className="text-electric-light" aria-hidden="true" />
                  {t.order.sendTitle}
                </h4>
                <p className="mt-2 text-[0.76rem] leading-6 text-silver/50">{t.order.sendNote}</p>

                <div className="mt-4 rounded-2xl border border-electric-light/20 bg-electric/[0.07] p-4">
                  <p className="text-[0.84rem] font-extrabold text-white">{t.order.guideTitle}</p>
                  <ol className="mt-3 space-y-2.5">
                    {[t.order.guideStep1, t.order.guideStep2].map((step, index) => (
                      <li key={step} className="flex items-start gap-3 text-[0.82rem] leading-7 text-silver/85">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-electric to-violetneon font-latin text-[0.78rem] font-bold text-white">
                          {lang === 'fa' ? ['۱', '۲'][index] : index + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-3 text-[0.7rem] leading-6 text-silver/45">{t.order.guideHint}</p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {SOCIALS.map((social) => (
                    <button
                      key={social.id}
                      type="button"
                      onClick={() => void handlePlatform(social.url, social.label[lang])}
                      aria-label={t.order.openPlatform.replace('{platform}', social.label[lang])}
                      className="group flex items-center gap-2.5 rounded-2xl border border-white/[0.09] bg-white/[0.035] p-2.5 text-start transition-all duration-300 hover:-translate-y-0.5 hover:border-electric-light/50 hover:bg-electric/[0.12] hover:shadow-[0_14px_30px_-18px_rgba(59,130,255,0.9)] sm:flex-col sm:justify-center sm:gap-2 sm:p-3.5 sm:text-center"
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] p-1.5 transition-transform duration-300 group-hover:scale-105">
                        <SocialIcon icon={social.icon} className="h-full w-full" />
                      </span>
                      <span className="flex min-w-0 flex-col sm:items-center">
                        <span className="text-[0.82rem] font-extrabold text-white">{social.label[lang]}</span>
                        <span className="max-w-full truncate text-[0.62rem] text-silver/45" dir="ltr">
                          {social.handle}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          </Reveal>

          {/* Contact info card */}
          <Reveal className="lg:col-span-5" y={34} delay={0.1}>
            <aside className="glass relative overflow-hidden rounded-[2rem] p-6 md:p-7">
              <div className="pointer-events-none absolute -start-16 -top-16 h-44 w-44 rounded-full bg-violetneon/20 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <span className="eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-electric-light shadow-[0_0_10px_2px_rgba(124,176,255,0.7)]" />
                  {t.order.badge}
                </span>
                <h3 className="mt-5 text-[1.35rem] font-extrabold leading-[1.6] text-white md:text-[1.55rem]">
                  {t.order.infoTitle}
                </h3>
                <p className="mt-3 text-[0.86rem] leading-8 text-silver/60">{t.order.infoText}</p>

                <div className="mt-6 rounded-2xl border border-electric-light/25 bg-gradient-to-br from-electric/[0.14] to-violetneon/[0.08] p-4">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] p-1.5">
                      <SocialIcon icon="send" className="h-full w-full" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.88rem] font-extrabold leading-6 text-white">{t.order.botTitle}</p>
                      <p className="mt-1 text-[0.76rem] leading-6 text-silver/65">{t.order.botNote}</p>
                    </div>
                  </div>
                  <a
                    href={TELEGRAM_BOT.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-4 w-full"
                  >
                    <SocialIcon icon="send" className="h-[18px] w-[18px]" />
                    {t.order.botCta}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <p className="mt-2.5 text-center text-[0.68rem] text-silver/40" dir="ltr">
                    {TELEGRAM_BOT.handle}
                  </p>
                </div>

                <div className="mt-7">
                  <h4 className="flex items-center gap-2 text-[0.8rem] font-bold text-silver/85">
                    <span className="h-1 w-1 rotate-45 bg-electric-light" aria-hidden="true" />
                    {t.order.socialsTitle}
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {SOCIALS.map((social) => (
                      <li key={social.id}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3 transition-all duration-300 hover:border-electric-light/40 hover:bg-white/[0.06]"
                        >
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] p-1.5">
                            <SocialIcon icon={social.icon} className="h-full w-full" />
                          </span>
                          <span className="flex min-w-0 flex-col">
                            <span className="text-[0.86rem] font-bold leading-5 text-white">{social.label[lang]}</span>
                            <span className="truncate text-[0.7rem] leading-5 text-silver/45" dir="ltr">
                              {social.handle}
                            </span>
                          </span>
                          <ArrowUpRight
                            size={15}
                            className="ms-auto shrink-0 text-silver/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-electric-light"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-white/[0.07] pt-6">
                  <h4 className="flex items-center gap-2 text-[0.8rem] font-bold text-silver/85">
                    <span className="h-1 w-1 rotate-45 bg-violetneon" aria-hidden="true" />
                    {t.order.channelsTitle}
                  </h4>
                  <p className="mt-2 text-[0.74rem] leading-6 text-silver/45">{t.order.channelsNote}</p>
                  <ul className="mt-3.5 space-y-2.5">
                    {CHANNELS.map((channel) => (
                      <li key={channel.id}>
                        <a
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3 transition-all duration-300 hover:border-violetneon/45 hover:bg-white/[0.06]"
                        >
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] p-1.5">
                            <SocialIcon icon={channel.icon} className="h-full w-full" />
                          </span>
                          <span className="flex min-w-0 flex-col text-start">
                            <span className="text-[0.84rem] font-bold leading-6 text-white">{channel.name[lang]}</span>
                            <span className="truncate text-[0.68rem] leading-5 text-silver/45" dir="ltr">
                              {channel.handle}
                            </span>
                          </span>
                          <ArrowUpRight
                            size={15}
                            className="ms-auto shrink-0 text-silver/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-violetneon-light"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 flex items-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.025] px-4 py-3 text-[0.72rem] leading-6 text-silver/45">
                  <Sparkles size={13} className="shrink-0 text-electric-light/70" aria-hidden="true" />
                  {t.order.responseNote}
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
