import { useState } from "react";

type Pair = [0 | 1, 0 | 1] | null;

/** 量子もつれ:片方を測定するともう片方が瞬時に決まるデモ */
export default function Entanglement() {
  const [result, setResult] = useState<Pair>(null);

  const measure = () => {
    const v = Math.random() < 0.5 ? 0 : 1;
    setResult([v, v]); // ベル状態 (|00⟩+|11⟩)/√2 → 常に同じ値
  };

  const collapsed = result !== null;

  return (
    <div className="ent-demo">
      <div className="ent-stage">
        <div className={`ent-particle ${collapsed ? "ent-collapsed" : ""}`}>
          <div className="ent-orb">{collapsed ? result![0] : "?"}</div>
          <span className="ent-name">量子ビット A</span>
        </div>

        <div className={`ent-link ${collapsed ? "ent-link-collapsed" : ""}`}>
          <svg width="100%" height="40" viewBox="0 0 200 40" preserveAspectRatio="none">
            <path
              d="M0,20 Q25,4 50,20 T100,20 T150,20 T200,20"
              fill="none"
              stroke="url(#entGrad)"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              className="ent-wave"
            />
            <defs>
              <linearGradient id="entGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7c6cff" />
                <stop offset="100%" stopColor="#ff6ccb" />
              </linearGradient>
            </defs>
          </svg>
          <span className="ent-link-label">{collapsed ? "相関が確定" : "もつれ状態"}</span>
        </div>

        <div className={`ent-particle ${collapsed ? "ent-collapsed" : ""}`}>
          <div className="ent-orb ent-orb-b">{collapsed ? result![1] : "?"}</div>
          <span className="ent-name">量子ビット B</span>
        </div>
      </div>

      <div className="ent-formula">
        |Φ⁺⟩ = (|00⟩ + |11⟩) / √2
      </div>

      <div className="ent-controls">
        {!collapsed ? (
          <button className="gate-btn gate-btn-measure" onClick={measure}>
            量子ビットAを測定する 📏
          </button>
        ) : (
          <>
            <p className="ent-result-text">
              Aが <strong>{result![0]}</strong> に決まった瞬間、どれだけ離れていても Bも{" "}
              <strong>{result![1]}</strong> に確定しました。
            </p>
            <button className="gate-btn gate-btn-reset" onClick={() => setResult(null)}>
              もう一度もつれさせる
            </button>
          </>
        )}
      </div>
    </div>
  );
}
