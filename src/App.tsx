import BlochSphere from "./components/BlochSphere";
import BitVsQubit from "./components/BitVsQubit";
import GateDemo from "./components/GateDemo";
import Entanglement from "./components/Entanglement";
import Interference from "./components/Interference";
import IonTrap3D from "./components/IonTrap3D";
import Connectivity3D from "./components/Connectivity3D";
import Atom3D from "./components/Atom3D";
import Reveal from "./components/Reveal";
import chibi from "./assets/chibi.png";

const ionqStrengths = [
  { icon: "🎯", title: "業界最高水準のゲート精度", body: "2量子ビットゲートで99.9%超のフィデリティを達成。量子計算はゲートを何千回も重ねるため、わずかな精度差が結果を大きく左右します。" },
  { icon: "⏱️", title: "桁違いのコヒーレンス時間", body: "超伝導量子ビットの寿命がマイクロ秒単位なのに対し、イオンの量子状態は秒〜分オーダーで保持可能。じっくり複雑な計算に取り組めます。" },
  { icon: "🌡️", title: "巨大な希釈冷凍機が不要", body: "超伝導方式に必須の-273℃(ミリケルビン)冷却装置が不要。レーザー冷却と真空チャンバーで動作し、装置の小型化・データセンター設置に有利です。" },
  { icon: "📈", title: "#AQで性能を正直に公開", body: "単なる量子ビット数ではなく、実際に解けるアルゴリズムの規模を表す独自指標「アルゴリズム量子ビット数(#AQ)」で性能を測定・公開しています。" },
  { icon: "☁️", title: "3大クラウドすべてで使える", body: "AWS Braket・Microsoft Azure Quantum・Google Cloud のすべてから利用できる唯一の量子コンピュータ企業。今日からブラウザで試せます。" },
  { icon: "🚀", title: "ニューヨーク証券取引所上場", body: "量子コンピュータ専業として世界初の上場企業(NYSE: IONQ)。量子ネットワークや誤り訂正への明確なロードマップを掲げています。" },
];

const applications = [
  { icon: "🔐", title: "暗号", body: "ショアのアルゴリズムは大きな数の素因数分解を高速化し、現在のRSA暗号に影響を与えます。同時に、量子鍵配送(QKD)は原理的に盗聴不可能な通信を実現します。" },
  { icon: "💊", title: "創薬・材料科学", body: "分子は本質的に量子的な存在。量子コンピュータは分子のふるまいを自然にシミュレートでき、新薬や新素材(触媒・電池など)の開発を加速すると期待されています。" },
  { icon: "🚚", title: "最適化", body: "配送ルート、金融ポートフォリオ、工場のスケジューリングなど、組み合わせが爆発する最適化問題への応用が研究されています。" },
  { icon: "🤖", title: "機械学習", body: "量子機械学習(QML)は、高次元データの扱いや特定のパターン認識で古典計算を超える可能性が探求されている新しい分野です。" },
];

export default function App() {
  return (
    <div className="page">
      {/* 背景の浮遊パーティクル */}
      <div className="bg-particles" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} className="particle" style={{
            left: `${(i * 53) % 100}%`,
            animationDelay: `${(i * 1.7) % 12}s`,
            animationDuration: `${14 + (i % 5) * 4}s`,
          }} />
        ))}
      </div>

      {/* ヒーロー */}
      <header className="hero">
        <div className="hero-text">
          <p className="hero-kicker">QUANTUM COMPUTING</p>
          <h1>
            量子コンピュータ<span className="hero-accent">入門</span>
          </h1>
          <p className="hero-sub">
            重ね合わせ・もつれ・干渉 —— 量子力学の不思議な性質を計算の力に変える、
            まったく新しいコンピュータの仕組みをアニメーションで学びましょう。
          </p>
          <a className="hero-cta" href="#qubit">学び始める ↓</a>
        </div>
        <div className="hero-visual">
          <BlochSphere />
          <p className="hero-visual-caption">ブロッホ球:量子ビットの状態を表す球面</p>
        </div>
      </header>

      <main>
        {/* 量子ビット */}
        <section id="qubit" className="section">
          <Reveal>
            <span className="section-num">01</span>
            <h2>ビット vs 量子ビット</h2>
            <p className="section-lead">
              古典コンピュータの情報の最小単位は「ビット」。量子コンピュータでは「量子ビット(qubit)」を使います。
              その決定的な違いは、<strong>状態を1つに定めなくてよい</strong>ことです。
            </p>
          </Reveal>
          <Reveal delay={120}>
            <BitVsQubit />
          </Reveal>
        </section>

        {/* 重ね合わせ・ゲート */}
        <section className="section">
          <Reveal>
            <span className="section-num">02</span>
            <h2>重ね合わせと量子ゲート</h2>
            <p className="section-lead">
              量子ビットの状態は |ψ⟩ = α|0⟩ + β|1⟩ と書けます。α, β は「確率振幅」で、
              測定すると確率 |α|² で 0、確率 |β|² で 1 が得られます。
              <strong>量子ゲート</strong>はこの状態ベクトルを回転させる操作です。
              実際にゲートを適用して試してみましょう。
            </p>
          </Reveal>
          <Reveal delay={120}>
            <GateDemo />
          </Reveal>
          <Reveal delay={200}>
            <p className="section-note">
              💡 <strong>H</strong> を1回押すと 50%/50% の重ね合わせに。<strong>H</strong> をもう一度押すと…
              元の |0⟩ に戻ります。これが次のセクションで学ぶ「干渉」の効果です。
            </p>
          </Reveal>
        </section>

        {/* 干渉 */}
        <section className="section">
          <Reveal>
            <span className="section-num">03</span>
            <h2>干渉 —— 量子計算のエンジン</h2>
            <p className="section-lead">
              確率振幅は波のように<strong>足し合わされます</strong>。位相が揃えば強め合い、
              逆位相なら打ち消し合う。量子アルゴリズムは、
              <strong>間違った答えへの経路を打ち消し合わせ、正しい答えだけを強め合わせる</strong>ように設計されています。
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Interference />
          </Reveal>
        </section>

        {/* もつれ */}
        <section className="section">
          <Reveal>
            <span className="section-num">04</span>
            <h2>量子もつれ</h2>
            <p className="section-lead">
              複数の量子ビットは「もつれ」た状態を作れます。もつれた2つの量子ビットは、
              どんなに離れていても測定結果が<strong>完全に相関</strong>します。
              アインシュタインが「不気味な遠隔作用」と呼んだ現象です。
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Entanglement />
          </Reveal>
        </section>

        {/* 応用 */}
        <section className="section">
          <Reveal>
            <span className="section-num">05</span>
            <h2>何に使えるの?</h2>
            <p className="section-lead">
              量子コンピュータは万能の高速計算機ではありません。しかし特定の問題では、
              古典コンピュータでは現実的に不可能な計算を可能にすると期待されています。
            </p>
          </Reveal>
          <div className="app-grid">
            {applications.map((a, i) => (
              <Reveal key={a.title} delay={i * 100}>
                <div className="app-card">
                  <span className="app-icon">{a.icon}</span>
                  <h3>{a.title}</h3>
                  <p>{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* IonQ */}
        <section id="ionq" className="section">
          <Reveal>
            <span className="section-num">06</span>
            <h2>IonQ —— イオントラップ方式の最前線</h2>
            <div className="ionq-intro">
              <p className="section-lead ionq-lead">
                量子ビットの作り方には超伝導回路・光子・イオントラップなど複数の方式があります。
                <strong>IonQ</strong> が採用するイオントラップ方式は、
                <strong>自然が作った完全に均一な原子</strong>をそのまま量子ビットとして使います。
                製造ばらつきがゼロで、1つ1つの量子ビットが理想的にふるまうのが最大の特長です。
              </p>
              <div className="ionq-atom">
                <Atom3D />
                <p className="ionq-atom-caption">Yb⁺ イオン = 天然の完璧な量子ビット</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <IonTrap3D />
          </Reveal>

          <Reveal delay={150}>
            <h3 className="sub-heading">全結合 —— IonQ最大の武器</h3>
            <p className="section-lead">
              超伝導チップでは量子ビットは<strong>隣同士としか</strong>相互作用できません。
              一方、宙に浮いたイオンはクーロン力で全員つながっているため、
              <strong>どの量子ビットのペアでも直接ゲート操作</strong>できます。
            </p>
            <Connectivity3D />
          </Reveal>

          <div className="app-grid ionq-strength-grid">
            {ionqStrengths.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="app-card ionq-card">
                  <span className="app-icon">{s.icon}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ましろ㌠ × IonQ */}
        <section id="mashiro" className="section section-mashiro">
          <Reveal>
            <div className="mashiro-stage">
              <div className="mashiro-glow" aria-hidden="true" />
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i} className="sparkle" aria-hidden="true" style={{
                  left: `${8 + ((i * 37) % 84)}%`,
                  top: `${5 + ((i * 53) % 80)}%`,
                  animationDelay: `${(i * 0.45) % 3}s`,
                }}>✦</span>
              ))}
              <img src={chibi} alt="ましろ㌠のちびキャラ" className="mashiro-img" />
              <h2 className="mashiro-heading">
                ましろ㌠は <span className="mashiro-ionq">IonQ</span> を応援しています 💜
              </h2>
              <p className="mashiro-text">
                完璧な原子量子ビット、全結合アーキテクチャ、そして誠実な性能指標。
                量子コンピュータの未来はイオントラップとともに。
              </p>
            </div>
          </Reveal>
        </section>

      </main>
    </div>
  );
}
