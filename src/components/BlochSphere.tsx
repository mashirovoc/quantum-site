import { useEffect, useRef, useState } from "react";

/** 状態ベクトルが歳差運動するブロッホ球のSVGアニメーション */
export default function BlochSphere({ size = 320 }: { size?: number }) {
  const [t, setT] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    let start: number | null = null;
    const loop = (now: number) => {
      if (start === null) start = now;
      setT((now - start) / 1000);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const c = size / 2;
  const r = size * 0.38;

  // 状態ベクトル: 極角θはゆっくり揺れ、方位角φは回転(歳差運動)
  const theta = Math.PI / 3 + Math.sin(t * 0.5) * 0.35;
  const phi = t * 1.2;

  // 3D → 2D 投影(簡易斜投影)
  const x3 = Math.sin(theta) * Math.cos(phi);
  const y3 = Math.sin(theta) * Math.sin(phi);
  const z3 = Math.cos(theta);
  const px = c + r * (x3 * 0.95 + y3 * 0.4);
  const py = c - r * (z3 * 0.95 - y3 * 0.28);
  const depth = y3; // 奥行き(手前が正)

  const trail: { x: number; y: number; o: number }[] = [];
  for (let i = 1; i <= 24; i++) {
    const tt = t - i * 0.045;
    const th = Math.PI / 3 + Math.sin(tt * 0.5) * 0.35;
    const ph = tt * 1.2;
    const tx = Math.sin(th) * Math.cos(ph);
    const ty = Math.sin(th) * Math.sin(ph);
    const tz = Math.cos(th);
    trail.push({
      x: c + r * (tx * 0.95 + ty * 0.4),
      y: c - r * (tz * 0.95 - ty * 0.28),
      o: (1 - i / 24) * 0.5,
    });
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="ブロッホ球のアニメーション">
      <defs>
        <radialGradient id="sphereGrad" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="rgba(120,140,255,0.28)" />
          <stop offset="100%" stopColor="rgba(30,30,80,0.12)" />
        </radialGradient>
        <linearGradient id="vecGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c6cff" />
          <stop offset="100%" stopColor="#4dd8ff" />
        </linearGradient>
      </defs>

      {/* 球体 */}
      <circle cx={c} cy={c} r={r} fill="url(#sphereGrad)" stroke="rgba(140,160,255,0.45)" strokeWidth="1.5" />
      {/* 赤道と子午線 */}
      <ellipse cx={c} cy={c} rx={r} ry={r * 0.3} fill="none" stroke="rgba(140,160,255,0.3)" strokeWidth="1" />
      <ellipse cx={c} cy={c} rx={r * 0.3} ry={r} fill="none" stroke="rgba(140,160,255,0.2)" strokeWidth="1" />

      {/* 軸ラベル */}
      <line x1={c} y1={c - r - 14} x2={c} y2={c + r + 14} stroke="rgba(200,210,255,0.25)" strokeWidth="1" strokeDasharray="4 4" />
      <text x={c + 10} y={c - r - 8} fill="rgba(220,225,255,0.9)" fontSize="15" fontFamily="monospace">|0⟩</text>
      <text x={c + 10} y={c + r + 18} fill="rgba(220,225,255,0.9)" fontSize="15" fontFamily="monospace">|1⟩</text>

      {/* 軌跡 */}
      {trail.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2.2} fill="#4dd8ff" opacity={p.o} />
      ))}

      {/* 状態ベクトル */}
      <line x1={c} y1={c} x2={px} y2={py} stroke="url(#vecGrad)" strokeWidth="3" strokeLinecap="round" />
      <circle cx={px} cy={py} r={depth > 0 ? 7 : 5.5} fill="#4dd8ff">
        <animate attributeName="opacity" values="1;0.7;1" dur="1.6s" repeatCount="indefinite" />
      </circle>
      <circle cx={px} cy={py} r={13} fill="none" stroke="#4dd8ff" strokeWidth="1" opacity="0.4" />
      <circle cx={c} cy={c} r={3} fill="rgba(220,225,255,0.8)" />
    </svg>
  );
}
