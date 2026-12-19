/** MJ personal monogram — geometric, drawn as SVG so it scales crisply. */
export function Monogram({ size = 40, draw = false, className }: { size?: number; draw?: boolean; className?: string }) {
  const stroke = { fill: "none", strokeWidth: 3.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role="img" aria-label="MJ monogram">
      <defs>
        <linearGradient id="mj-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgb(var(--platinum))" />
          <stop offset="0.55" stopColor="rgb(var(--accent))" />
          <stop offset="1" stopColor="rgb(var(--cyan))" />
        </linearGradient>
      </defs>
      <path d="M32 3 L57 17.5 L57 46.5 L32 61 L7 46.5 L7 17.5 Z" stroke="url(#mj-g)" {...stroke} strokeWidth={1.6} opacity={0.7}
        className={draw ? "mj-draw" : undefined} style={draw ? { strokeDasharray: 180, strokeDashoffset: 180 } : undefined} />
      <path d="M17 44 V22 L27 34 L37 22 V44" stroke="url(#mj-g)" {...stroke}
        className={draw ? "mj-draw mj-d2" : undefined} style={draw ? { strokeDasharray: 90, strokeDashoffset: 90 } : undefined} />
      <path d="M46 22 V38 a6 6 0 0 1 -6 6 h-1" stroke="url(#mj-g)" {...stroke}
        className={draw ? "mj-draw mj-d3" : undefined} style={draw ? { strokeDasharray: 50, strokeDashoffset: 50 } : undefined} />
    </svg>
  );
}
