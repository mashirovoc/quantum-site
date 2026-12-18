import { useEffect, useRef, useState } from "react";

/**
 * 結合方式の比較3Dアニメーション。
 * 左:超伝導方式(隣接結合のみ、何ホップも必要)
 * 右:IonQのイオントラップ(全結合、どのペアも直接ゲート)
 */
export default function Connectivity3D() {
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

  const W = 320;
  const H = 260;

  /* ---- 左:3x3 格子(隣接結合) ---- */
  const gpos = (row: number, col: number) => ({
    x: 70 + col * 90,
    y: 45 + row * 80,
  });
  // 左上→右下へ 4ホップの経路
  const route = [
    [0, 0],
    [0, 1],
    [0, 2],
    [1, 2],
    [2, 2],
  ].map(([r, c]) => gpos(r, c));

  const gridCycle = 3.2;
  const gp = (t % gridCycle) / gridCycle;
  const segF = gp * (route.length - 1);
  const seg = Math.min(Math.floor(segF), route.length - 2);
  const frac = segF - seg;
  const gpulse = {
    x: route[seg].x + (route[seg + 1].x - route[seg].x) * frac,
    y: route[seg].y + (route[seg + 1].y - route[seg].y) * frac,
  };

  /* ---- 右:8イオンの全結合(3D回転) ---- */
  const cx = W / 2;
  const cy = H / 2 + 6;
  const R = 1;
  const scale = 92;
  const A = t * 0.4;
  const NODES = 8;

  const nodes = Array.from({ length: NODES }, (_, i) => {
    const th = (i / NODES) * Math.PI * 2;
    const x = R * Math.cos(th);
    const z = R * Math.sin(th);
    const xr = x * Math.cos(A) + z * Math.sin(A);
    const zr = -x * Math.sin(A) + z * Math.cos(A);
    return { x: cx + xr * scale, y: cy + zr * scale * 0.42, d: zr };
  });

  const pairs: [number, number][] = [];
  for (let i = 0; i < NODES; i++)
    for (let j = i + 1; j < NODES; j++) pairs.push([i, j]);

  const pairCycle = 1.4;
  const pairIdx = (Math.floor(t / pairCycle) * 11) % pairs.length;
  const [pa, pb] = pairs[pairIdx];
  const pp = (t % pairCycle) / pairCycle;
  const ppulse = {
    x: nodes[pa].x + (nodes[pb].x - nodes[pa].x) * pp,
    y: nodes[pa].y + (nodes[pb].y - nodes[pa].y) * pp,
  };

  return (
    <div className="conn-grid">
      <div className="conn-panel">
        <h4>超伝導方式(隣接結合)</h4>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="超伝導方式の隣接結合">
          {/* 格子のエッジ */}
          {[0, 1, 2].map((r) =>
            [0, 1].map((c) => {
              const a = gpos(r, c);
              const b = gpos(r, c + 1);
              return <line key={`h${r}${c}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgba(160,168,200,0.3)" strokeWidth={2} />;
            }),
          )}
          {[0, 1].map((r) =>
            [0, 1, 2].map((c) => {
              const a = gpos(r, c);
              const b = gpos(r + 1, c);
              return <line key={`v${r}${c}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgba(160,168,200,0.3)" strokeWidth={2} />;
            }),
          )}
          {/* 経路ハイライト */}
          {route.slice(0, -1).map((p, i) => (
            <line key={i} x1={p.x} y1={p.y} x2={route[i + 1].x} y2={route[i + 1].y} stroke="rgba(255,108,203,0.35)" strokeWidth={3} />
          ))}
          {/* ノード */}
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const p = gpos(r, c);
              const isEnd = (r === 0 && c === 0) || (r === 2 && c === 2);
              return (
                <circle key={`${r}${c}`} cx={p.x} cy={p.y} r={11} fill={isEnd ? "#ff6ccb" : "#3a3a6a"} stroke="rgba(200,210,255,0.4)" strokeWidth={1.5} />
              );
            }),
          )}
          {/* 移動パルス */}
          <circle cx={gpulse.x} cy={gpulse.y} r={7} fill="#ffb3e2">
            <animate attributeName="opacity" values="1;0.6;1" dur="0.5s" repeatCount="indefinite" />
          </circle>
        </svg>
        <p className="conn-caption">
          離れた量子ビット同士は<strong>SWAP操作を何回も繰り返して</strong>情報を運ぶ必要
          → その分エラーが蓄積 😢
        </p>
      </div>

      <div className="conn-panel conn-panel-ionq">
        <h4>IonQ イオントラップ(全結合)</h4>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="IonQの全結合アーキテクチャ">
          {/* 全ペアの結合線 */}
          {pairs.map(([i, j], k) => (
            <line
              key={k}
              x1={nodes[i].x}
              y1={nodes[i].y}
              x2={nodes[j].x}
              y2={nodes[j].y}
              stroke={k === pairIdx ? "rgba(77,216,255,0.9)" : "rgba(124,108,255,0.14)"}
              strokeWidth={k === pairIdx ? 2.5 : 1}
            />
          ))}
          {/* ノード(奥行きで大きさ変化) */}
          {nodes.map((p, i) => {
            const near = (p.d + 1) / 2;
            const active = i === pa || i === pb;
            return (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={7 + near * 4}
                fill={active ? "#4dd8ff" : "#5a6cff"}
                opacity={0.55 + near * 0.45}
              />
            );
          })}
          {/* 直行パルス */}
          <circle cx={ppulse.x} cy={ppulse.y} r={6.5} fill="#bff0ff" />
        </svg>
        <p className="conn-caption">
          どのペアでも<strong>1ステップで直接ゲート</strong>できる全結合。
          回路が浅くなり、エラーが激減 ✨
        </p>
      </div>
    </div>
  );
}
