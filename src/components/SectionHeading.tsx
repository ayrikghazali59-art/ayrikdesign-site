import type { ReactNode } from 'react';
import { cn } from '../lib/utils';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
  className?: string;
  id?: string;
}

export function SectionHeading({ eyebrow, title, subtitle, center = true, className, id }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col', center ? 'items-center text-center' : 'items-start text-start', className)}>
      <Reveal>
        <span className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-electric-light shadow-[0_0_10px_2px_rgba(124,176,255,0.7)]" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 id={id} className="section-title">
          {title}
        </h2>
      </Reveal>
      {subtitle ? (
        <Reveal delay={0.16}>
          <p className={cn('section-sub', center && 'mx-auto')}>{subtitle}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
