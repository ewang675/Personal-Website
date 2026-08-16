// Fixed, non-interactive backdrop: soft color-tinted blobs plus the thin
// black line/circle doodles pulled from the slide deck's decorative shapes.

function DecorativeBackground() {
  return (
    <div className="decor" aria-hidden="true">
      <svg className="decor-shapes" width="100%" height="100%">
        <circle cx="6%" cy="12%" r="46" className="decor-circle" />
        <line x1="10%" y1="6%" x2="16%" y2="18%" className="decor-line" />
        <circle cx="93%" cy="22%" r="30" className="decor-circle" />
        <line x1="88%" y1="14%" x2="97%" y2="28%" className="decor-line" />
        <line x1="82%" y1="70%" x2="90%" y2="82%" className="decor-line" />
        <circle cx="88%" cy="88%" r="58" className="decor-circle" />
        <circle cx="4%" cy="82%" r="34" className="decor-circle" />
        <line x1="2%" y1="55%" x2="9%" y2="66%" className="decor-line" />
      </svg>
    </div>
  )
}

export default DecorativeBackground
