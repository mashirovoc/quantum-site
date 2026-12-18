import { useEffect, useRef, useState } from "react";

/** 2つの波の干渉:位相差スライダーで強め合い/打ち消し合いを見るデモ */
export default function Interference() {
  const [phase, setPhase] = useState(0); // 位相差(ラジアン)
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

  const W = 560;
  const H = 90;
  const N = 120;
  const k = (Math.PI * 2 * 3) / W; // 3周期分
  const omega = 2.4;

  const wavePath = (amp: number, ph: number, scale = 1) => {
    let d = "";
    for (let i = 0; i <= N; i++) {
      const x = (i / N) * W;
      const y = H / 2 - amp * scale * Math.sin(k * x - omega * t + ph);
      d += (i === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1);
    }
    return d;
  };

  // 合成波: sin(kx-ωt) + sin(kx-ωt+φ) = 2cos(φ/2)sin(kx-ωt+φ/2)
  const combinedAmp = 2 * Math.cos(phase / 2);
  const degrees = Math.round((phase * 180) / Math.PI);
  const strength = Math.abs(combinedAmp) / 2; // 0〜1

  return (
    <div className="interference">
      <div className="wave-rows">
        <div className="wave-row">
          <span className="wave-label">波 A</span>
          <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
            <path d={wavePath(28, 0)} fill="none" stroke="#7c6cff" strokeWidth="2.5" />
          </svg>
        </div>
        <div className="wave-row">
          <span className="wave-label">波 B</span>
          <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
            <path d={wavePath(28, phase)} fill="none" stroke="#ff6ccb" strokeWidth="2.5" />
          </svg>
        </div>
        <div className="wave-row wave-row-sum">
          <span className="wave-label">合成</span>
          <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
            <path d={wavePath(28 * combinedAmp, phase / 2, 1)} fill="none" stroke="#4dd8ff" strokeWidth="3" />
          </svg>
        </div>
      </div>

      <div className="phase-control">
        <label htmlFor="phase-slider">位相差: {degrees}°</label>
        <input
          id="phase-slider"
          type="range"
          min={0}
          max={Math.PI}
          step={0.01}
          value={phase}
          onChange={(e) => setPhase(Number(e.target.value))}
        />
        <div className={`phase-verdict ${strength > 0.6 ? "verdict-strong" : strength < 0.25 ? "verdict-cancel" : ""}`}>
          {strength > 0.6 ? "強め合う干渉 ✨" : strength < 0.25 ? "打ち消し合う干渉 🚫" : "部分的な干渉"}
        </div>
      </div>
    </div>
  );
}
