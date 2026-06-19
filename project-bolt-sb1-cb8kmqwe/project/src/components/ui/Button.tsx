import { ReactNode } from 'react';
import { cn } from './cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    'text-white bg-gradient-to-r from-brand-600 via-violet2-600 to-brand-500 hover:from-brand-500 hover:via-violet2-500 hover:to-brand-400 shadow-glow hover:shadow-glow',
  secondary:
    'text-white bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] hover:border-white/20 backdrop-blur-md',
  ghost: 'text-slate-300 hover:text-white hover:bg-white/[0.06]',
  outline:
    'text-white border border-brand-400/40 hover:border-brand-300 hover:bg-brand-500/10',
};

const sizes: Record<Size, string> = {
  sm: 'text-sm px-4 py-2',
  md: 'text-sm px-5 py-2.5',
  lg: 'text-base px-7 py-3.5',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  onClick,
  disabled,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition-all duration-300 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/60',
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </button>
  );
}
