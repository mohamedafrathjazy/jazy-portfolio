/** Lightweight SVG network for mobile, low-power devices and reduced-motion users. */
export function NetworkFallback() {
  const nodes = [
    [8, 20], [22, 12], [35, 28], [15, 45], [30, 60], [10, 78], [28, 88], [48, 15], [62, 30], [55, 52], [70, 70], [85, 18], [92, 42], [80, 85], [45, 80], [65, 92],
  ];
  const links = [[0,1],[1,2],[0,3],[2,3],[3,4],[4,5],[5,6],[2,7],[7,8],[8,9],[9,4],[9,10],[8,11],[11,12],[12,10],[10,13],[6,14],[14,10],[14,15],[13,15]];
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      {links.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="rgb(var(--accent))" strokeOpacity="0.22" strokeWidth="0.15" vectorEffect="non-scaling-stroke"
          strokeDasharray="2 3" className="animate-dash" style={{ animationDuration: `${2 + (i % 4)}s` }} />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 0.7 : 0.35} fill={i % 5 === 0 ? "rgb(var(--cyan))" : "rgb(var(--accent))"} opacity="0.7" />
      ))}
    </svg>
  );
}
