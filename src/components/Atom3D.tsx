/** CSS 3D の原子モデル:原子核の周りを電子軌道リングが立体回転 */
export default function Atom3D() {
  return (
    <div className="atom3d" aria-hidden="true">
      <div className="atom-nucleus" />
      <div className="atom-ring atom-ring-1">
        <span className="atom-electron" />
      </div>
      <div className="atom-ring atom-ring-2">
        <span className="atom-electron" />
      </div>
      <div className="atom-ring atom-ring-3">
        <span className="atom-electron" />
      </div>
    </div>
  );
}
