import { cn } from './ui/cn';

export function Logo({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div className="relative">
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
          <defs>
            <linearGradient id="logo-grad" x1="0" y1="0" x2="34" y2="34">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <rect width="34" height="34" rx="10" fill="url(#logo-grad)" opacity="0.18" />
          <rect width="34" height="34" rx="10" fill="url(#logo-grad)" opacity="0.3" />
          <path
            d="M11 17 L15 22 L23 12"
            stroke="url(#logo-grad)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="17" cy="17" r="11" stroke="url(#logo-grad)" strokeWidth="1.2" opacity="0.4" />
        </svg>
        <div className="absolute inset-0 -z-10 rounded-[10px] bg-brand-500/40 blur-xl animate-pulse-glow" />
      </div>
      {showText && (
        <span className="text-lg font-semibold tracking-tight text-white">
          Career<span className="gradient-text">Bridge</span>
          <span className="ml-1 text-xs font-medium text-slate-500">AI</span>
        </span>
      )}
    </div>
  );
}
