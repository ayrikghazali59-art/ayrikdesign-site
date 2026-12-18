import type { SocialIconKey } from '../config/site';
import { cn } from '../lib/utils';

/** Official brand logos for the studio's social and messenger channels. */
const ICON_FILES: Record<string, string> = {
  instagram: 'instagram.svg',
  send: 'telegram.svg',
  message: 'rubika.png',
  messages: 'eitaa.svg',
};

export function SocialIcon({ icon, className }: { icon: SocialIconKey | string; className?: string }) {
  const file = ICON_FILES[icon] ?? ICON_FILES.instagram;
  return (
    <img
      src={`${import.meta.env.BASE_URL}icons/${file}`}
      alt=""
      aria-hidden="true"
      draggable={false}
      loading="lazy"
      decoding="async"
      className={cn('object-contain', className)}
    />
  );
}
