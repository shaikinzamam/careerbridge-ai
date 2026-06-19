interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  rightLabel?: string;
  color?: 'brand' | 'cyan' | 'violet' | 'success' | 'warning';
  size?: 'sm' | 'md';
}

const colorMap = {
  brand: 'from-brand-500 to-brand-400',
  cyan: 'from-cyan-500 to-cyan2-400',
  violet: 'from-violet2-500 to-violet2-400',
  success: 'from-emerald-500 to-emerald-400',
  warning: 'from-amber-500 to-amber-400',
};

export function ProgressBar({
  value,
  max = 100,
  label,
  rightLabel,
  color = 'brand',
  size = 'md',
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div>
      {(label || rightLabel) && (
        <div className="mb-1.5 flex items-center justify-between text-sm">
          {label && <span className="text-slate-300">{label}</span>}
          {rightLabel && <span className="text-slate-400">{rightLabel}</span>}
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-white/[0.06] ${
          size === 'sm' ? 'h-1.5' : 'h-2.5'
        }`}
      >
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colorMap[color]} transition-all duration-1000`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
