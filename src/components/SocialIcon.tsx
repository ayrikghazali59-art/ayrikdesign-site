import { Instagram, MessageCircle, MessagesSquare, Send } from 'lucide-react';
import type { SocialIconKey } from '../config/site';

export function SocialIcon({ icon, className }: { icon: SocialIconKey | string; className?: string }) {
  if (icon === 'instagram') return <Instagram className={className} aria-hidden="true" />;
  if (icon === 'send') return <Send className={className} aria-hidden="true" />;
  if (icon === 'messages') return <MessagesSquare className={className} aria-hidden="true" />;
  return <MessageCircle className={className} aria-hidden="true" />;
}
