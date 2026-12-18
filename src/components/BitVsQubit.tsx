import { useEffect, useState } from "react";

/** 古典ビット(0/1が交互)と量子ビット(重ね合わせ)の比較アニメーション */
export default function BitVsQubit() {
  const [bit, setBit] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setBit((b) => 1 - b), 1200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="compare-grid">
      <div className="compare-card">
        <h3>古典ビット</h3>
        <div className="bit-stage">
          <div className={`bit-face ${bit === 1 ? "bit-flipped" : ""}`}>
            <span className="bit-front">0</span>
            <span className="bit-back">1</span>
          </div>
        </div>
        <p>
          常に <code>0</code> か <code>1</code> の<strong>どちらか一方</strong>。
          スイッチのON/OFFと同じで、状態は1つに定まっています。
        </p>
      </div>

      <div className="compare-card compare-card-quantum">
        <h3>量子ビット(qubit)</h3>
        <div className="bit-stage">
          <div className="qubit-orb">
            <span className="qubit-label qubit-label-0">0</span>
            <span className="qubit-label qubit-label-1">1</span>
            <div className="qubit-ring" />
            <div className="qubit-ring qubit-ring-2" />
          </div>
        </div>
        <p>
          測定するまで <code>0</code> と <code>1</code> の
          <strong>重ね合わせ</strong>として存在。n個の量子ビットは 2<sup>n</sup>{" "}
          通りの状態を同時に扱えます。
        </p>
      </div>
    </div>
  );
}
