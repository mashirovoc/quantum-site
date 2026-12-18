import { useState } from "react";

type State = { a: number; b: number }; // |ψ⟩ = a|0⟩ + b|1⟩ (実数振幅)

const SQRT1_2 = Math.SQRT1_2;

const gates: Record<string, { label: string; desc: string; apply: (s: State) => State }> = {
  H: {
    label: "H",
    desc: "アダマールゲート:重ね合わせを作る",
    apply: ({ a, b }) => ({ a: (a + b) * SQRT1_2, b: (a - b) * SQRT1_2 }),
  },
  X: {
    label: "X",
    desc: "Xゲート:|0⟩と|1⟩を入れ替える(NOT)",
    apply: ({ a, b }) => ({ a: b, b: a }),
  },
  Z: {
    label: "Z",
    desc: "Zゲート:|1⟩の位相(符号)を反転する",
    apply: ({ a, b }) => ({ a, b: -b }),
  },
};

function fmt(x: number) {
  const v = Math.round(x * 1000) / 1000;
  return Object.is(v, -0) ? "0" : String(v);
}

/** ゲートを適用して量子状態の変化を見るインタラクティブデモ */
export default function GateDemo() {
  const [state, setState] = useState<State>({ a: 1, b: 0 });
  const [history, setHistory] = useState<string[]>([]);
  const [measured, setMeasured] = useState<0 | 1 | null>(null);
  const [flash, setFlash] = useState(0);

  const p0 = state.a * state.a;
  const p1 = state.b * state.b;

  // 単位円上の状態表示: 角度 = atan2(b, a)
  const angle = Math.atan2(state.b, state.a);
  const R = 80;
  const cx = 110;
  const cy = 110;
  const sx = cx + R * Math.cos(angle);
  const sy = cy - R * Math.sin(angle);

  const applyGate = (key: string) => {
    if (measured !== null) return;
    setState((s) => gates[key].apply(s));
    setHistory((h) => [...h, key]);
    setFlash((f) => f + 1);
  };

  const measure = () => {
    if (measured !== null) return;
    const outcome = Math.random() < p0 ? 0 : 1;
    setMeasured(outcome);
    setState(outcome === 0 ? { a: 1, b: 0 } : { a: 0, b: 1 });
    setHistory((h) => [...h, "測定"]);
  };

  const reset = () => {
    setState({ a: 1, b: 0 });
    setHistory([]);
    setMeasured(null);
  };

  return (
    <div className="gate-demo">
      <div className="gate-controls">
        <div className="gate-buttons">
          {Object.entries(gates).map(([key, g]) => (
            <button
              key={key}
              className="gate-btn"
              onClick={() => applyGate(key)}
              disabled={measured !== null}
              title={g.desc}
            >
              {g.label}
            </button>
          ))}
          <button className="gate-btn gate-btn-measure" onClick={measure} disabled={measured !== null}>
            測定 📏
          </button>
          <button className="gate-btn gate-btn-reset" onClick={reset}>
            リセット
          </button>
        </div>

        <div className="gate-history">
          <span className="gate-history-label">回路:</span>
          <span className="gate-history-items">
            |0⟩{history.map((g, i) => <span key={i} className="gate-chip">{g}</span>)}
          </span>
        </div>

        <div className="gate-state" key={flash}>
          <div className="state-formula">
            |ψ⟩ = <span className="amp">{fmt(state.a)}</span>|0⟩
            {state.b >= 0 ? " + " : " − "}
            <span className="amp">{fmt(Math.abs(state.b))}</span>|1⟩
          </div>
          <div className="prob-bars">
            <div className="prob-row">
              <span className="prob-label">P(0)</span>
              <div className="prob-track"><div className="prob-fill prob-fill-0" style={{ width: `${p0 * 100}%` }} /></div>
              <span className="prob-val">{Math.round(p0 * 100)}%</span>
            </div>
            <div className="prob-row">
              <span className="prob-label">P(1)</span>
              <div className="prob-track"><div className="prob-fill prob-fill-1" style={{ width: `${p1 * 100}%` }} /></div>
              <span className="prob-val">{Math.round(p1 * 100)}%</span>
            </div>
          </div>
          {measured !== null && (
            <div className="measure-result">測定結果: <strong>|{measured}⟩</strong> に収縮しました</div>
          )}
        </div>
      </div>

      <div className="gate-circle">
        <svg width="220" height="220" viewBox="0 0 220 220" role="img" aria-label="量子状態の単位円表示">
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(140,160,255,0.3)" strokeWidth="1.5" />
          <line x1={cx - R - 10} y1={cy} x2={cx + R + 10} y2={cy} stroke="rgba(200,210,255,0.18)" strokeWidth="1" />
          <line x1={cx} y1={cy - R - 10} x2={cx} y2={cy + R + 10} stroke="rgba(200,210,255,0.18)" strokeWidth="1" />
          <text x={cx + R + 4} y={cy - 6} fill="rgba(220,225,255,0.85)" fontSize="13" fontFamily="monospace">|0⟩</text>
          <text x={cx + 6} y={cy - R - 4} fill="rgba(220,225,255,0.85)" fontSize="13" fontFamily="monospace">|1⟩</text>
          <line x1={cx} y1={cy} x2={sx} y2={sy} stroke="#4dd8ff" strokeWidth="3" strokeLinecap="round" className="state-vector" />
          <circle cx={sx} cy={sy} r="7" fill="#4dd8ff" />
          <circle cx={cx} cy={cy} r="3" fill="rgba(220,225,255,0.8)" />
        </svg>
        <p className="gate-circle-caption">状態ベクトル(実数振幅の単位円)</p>
      </div>
    </div>
  );
}
