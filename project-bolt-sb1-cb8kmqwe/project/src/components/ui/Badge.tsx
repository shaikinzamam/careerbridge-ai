import { ReactNode } from 'react';
import { cn } from './cn';

type Tone = 'brand' | 'cyan' | 'violet' | 'success' | 'warning' | 'error' | 'neutral';

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

const tones: Record<Tone, string> = {
  brand: 'bg-brand-500/15 text-brand-300 border-brand-400/30',
  cyan: 'bg-cyan-500/15 text-cyan2-400 border-cyan-400/30',
  violet: 'bg-violet2-500/15 text-violet2-400 border-violet2-400/30',
  success: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  warning: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  error: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
  neutral: 'bg-white/[0.06] text-slate-300 border-white/10',
};

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
