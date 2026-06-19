interface RadarProps {
  axes: string[];
  series: { name: string; values: number[]; color: string }[];
  size?: number;
}

export function RadarChart({ axes, series, size = 340 }: RadarProps) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 48;
  const n = axes.length;
  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const point = (i: number, value: number) => {
    const rr = (r * value) / 100;
    return [cx + rr * Math.cos(angle(i)), cy + rr * Math.sin(angle(i))];
  };
  const rings = [25, 50, 75, 100];

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="overflow-visible">
        {/* rings */}
        {rings.map((ring) => {
          const pts = axes
            .map((_, i) => point(i, ring).join(','))
            .join(' ');
          return (
            <polygon
              key={ring}
              points={pts}
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth={1}
            />
          );
        })}
        {/* axes lines */}
        {axes.map((_, i) => {
          const [x, y] = point(i, 100);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke="rgba(255,255,255,0.07)"
              strokeWidth={1}
            />
          );
        })}
        {/* axis labels */}
        {axes.map((label, i) => {
          const [x, y] = point(i, 118);
          return (
            <text
              key={label}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-400 text-[10px]"
            >
              {label}
            </text>
          );
        })}
        {/* series */}
        {series.map((s) => {
          const pts = s.values
            .map((v, i) => point(i, v).join(','))
            .join(' ');
          return (
            <g key={s.name}>
              <polygon
                points={pts}
                fill={s.color}
                fillOpacity={0.18}
                stroke={s.color}
                strokeWidth={2}
                style={{ filter: 'drop-shadow(0 0 6px rgba(99,102,241,0.4))' }}
              />
              {s.values.map((v, i) => {
                const [x, y] = point(i, v);
                return (
                  <circle key={i} cx={x} cy={y} r={3} fill={s.color} />
                );
              })}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
        {series.map((s) => (
          <span key={s.name} className="flex items-center gap-2 text-xs text-slate-300">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: s.color }}
            />
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}
