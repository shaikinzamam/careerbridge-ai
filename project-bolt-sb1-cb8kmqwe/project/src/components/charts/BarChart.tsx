interface Bar {
  label: string;
  value: number;
  compare?: number;
}

interface BarChartProps {
  data: Bar[];
  height?: number;
}

export function BarChart({ data, height = 220 }: BarChartProps) {
  const max = Math.max(...data.map((d) => Math.max(d.value, d.compare ?? 0)), 100);
  return (
    <div className="flex items-end justify-between gap-3" style={{ height }}>
      {data.map((d, i) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="relative flex h-full w-full items-end justify-center gap-1">
            {d.compare !== undefined && (
              <div
                className="w-1/2 rounded-t-md bg-white/[0.08]"
                style={{ height: `${(d.compare / max) * 100}%` }}
                title={`Target: ${d.compare}%`}
              />
            )}
            <div
              className="w-1/2 rounded-t-md bg-gradient-to-t from-brand-600 to-cyan2-400 transition-all duration-1000"
              style={
                {
                  height: `${(d.value / max) * 100}%`,
                  animationDelay: `${i * 80}ms`,
                } as React.CSSProperties
              }
              title={`You: ${d.value}%`}
            />
          </div>
          <span className="whitespace-nowrap text-[10px] text-slate-400">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
