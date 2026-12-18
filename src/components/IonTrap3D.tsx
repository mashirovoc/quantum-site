import { useEffect, useRef, useState } from "react";

/**
 * イオントラップの3Dアニメーション。
 * 電極ロッドの中に捕捉されたイオン鎖がゆっくり回転し、
 * レーザーパルスが順番にイオンを操作する様子を描く。
 */
export default function IonTrap3D() {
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

  const W = 640;
  const H = 340;
  const cx = W / 2;
  const cy = H / 2 + 10;
  const scale = 200;
  const A = t * 0.3; // シーン全体のY軸回転

  const proj = (x: number, y: number, z: number) => {
    const xr = x * Math.cos(A) + z * Math.sin(A);
    const zr = -x * Math.sin(A) + z * Math.cos(A);
    return {
      x: cx + xr * scale,
      y: cy - y * scale + zr * scale * 0.32,
      d: zr, // 奥行き(手前が正)
    };
  };

  // 4本の電極ロッド
  const rodOffsets: [number, number][] = [
    [0.3, 0.3],
    [0.3, -0.3],
    [-0.3, 0.3],
    [-0.3, -0.3],
  ];

  // イオン鎖(呼吸モードで微振動)
  const N = 7;
  const ions = Array.from({ length: N }, (_, i) => {
    const x = -0.9 + (i * 1.8) / (N - 1) + 0.045 * Math.sin(t * 2.5 + i * 1.15);
    return { i, ...proj(x, 0, 0), x3: x };
  });

  // レーザー:1.6秒ごとに次のイオンへパルス
  const cycle = 1.6;
  const target = Math.floor(t / cycle) % N;
  const phase = (t % cycle) / cycle;
  const beamOn = phase < 0.35;
  const beamOpacity = beamOn ? Math.sin((phase / 0.35) * Math.PI) : 0;
  const ringPhase = phase >= 0.35 ? (phase - 0.35) / 0.65 : 0;
  const targetIon = ions[target];

  return (
    <div className="trap-panel">
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="イオントラップの3Dアニメーション">
        <defs>
          <linearGradient id="rodGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(140,160,255,0.05)" />
            <stop offset="50%" stopColor="rgba(140,160,255,0.5)" />
            <stop offset="100%" stopColor="rgba(140,160,255,0.05)" />
          </linearGradient>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,108,203,0)" />
            <stop offset="100%" stopColor="rgba(255,108,203,0.9)" />
          </linearGradient>
        </defs>

        {/* トラップの床の影 */}
        <ellipse cx={cx} cy={cy + 80} rx={230} ry={26} fill="rgba(124,108,255,0.08)" />

        {/* 電極ロッド */}
        {rodOffsets.map(([y, z], i) => {
          const p1 = proj(-1.25, y, z);
          const p2 = proj(1.25, y, z);
          return (
            <g key={i}>
              <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="url(#rodGrad)" strokeWidth={7} strokeLinecap="round" />
              <circle cx={p1.x} cy={p1.y} r={4} fill="rgba(140,160,255,0.35)" />
              <circle cx={p2.x} cy={p2.y} r={4} fill="rgba(140,160,255,0.35)" />
            </g>
          );
        })}

        {/* レーザービーム */}
        {beamOn && (
          <line
            x1={targetIon.x}
            y1={0}
            x2={targetIon.x}
            y2={targetIon.y}
            stroke="url(#beamGrad)"
            strokeWidth={3.5}
            opacity={beamOpacity}
          />
        )}

        {/* 蛍光リング(測定・操作後の光) */}
        {ringPhase > 0 && ringPhase < 1 && (
          <circle
            cx={targetIon.x}
            cy={targetIon.y}
            r={10 + ringPhase * 26}
            fill="none"
            stroke="#4dd8ff"
            strokeWidth={2}
            opacity={(1 - ringPhase) * 0.7}
          />
        )}

        {/* イオン鎖(奥行きでサイズ・明るさを変える) */}
        {ions.map((p) => {
          const near = (p.d + 1) / 2; // 0〜1
          const r = 8 + near * 4;
          const hit = p.i === target && beamOn;
          return (
            <g key={p.i}>
              <circle cx={p.x} cy={p.y} r={r * 2.1} fill={hit ? "rgba(255,108,203,0.25)" : "rgba(77,216,255,0.13)"} />
              <circle
                cx={p.x}
                cy={p.y}
                r={r}
                fill={hit ? "#ff9ddb" : "#5fd9ff"}
                opacity={0.6 + near * 0.4}
              />
              <circle cx={p.x - r * 0.3} cy={p.y - r * 0.3} r={r * 0.32} fill="rgba(255,255,255,0.8)" />
            </g>
          );
        })}

        {/* クーロン相互作用(隣接イオン間の点線) */}
        {ions.slice(0, -1).map((p, i) => (
          <line
            key={i}
            x1={p.x}
            y1={p.y}
            x2={ions[i + 1].x}
            y2={ions[i + 1].y}
            stroke="rgba(124,108,255,0.35)"
            strokeWidth={1.5}
            strokeDasharray="3 5"
          />
        ))}
      </svg>
      <p className="trap-caption">
        電磁場で宙に浮かべた<strong>イッテルビウム(Yb⁺)イオンの鎖</strong>。
        レーザーパルスが1個ずつ狙い撃ちしてゲート操作と測定を行います。
      </p>
    </div>
  );
}
