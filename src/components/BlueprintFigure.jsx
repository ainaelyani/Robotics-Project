// Decorative "blueprint" panel: a robot in its reference frame, with the d / x / y triangle.
export default function BlueprintFigure() {
  const grid = [];
  for (let i = 0; i <= 400; i += 20) {
    grid.push(<line key={`v${i}`} x1={i} y1="0" x2={i} y2="300" className={i % 100 === 0 ? 'bp-major' : 'bp-minor'} />);
    if (i <= 300) grid.push(<line key={`h${i}`} x1="0" y1={i} x2="400" y2={i} className={i % 100 === 0 ? 'bp-major' : 'bp-minor'} />);
  }
  // origin (80, 230); robot at (260, 110)
  return (
    <figure className="blueprint">
      <svg viewBox="0 0 400 300" role="img" aria-label="A robot moves distance d at angle theta from the origin, forming a right-angled triangle">
        {grid}
        <line x1="40" y1="230" x2="370" y2="230" className="bp-axis" />
        <line x1="80" y1="270" x2="80" y2="30" className="bp-axis" />
        <text x="372" y="226" className="bp-axis-label">x</text>
        <text x="86" y="36" className="bp-axis-label">y</text>

        <line x1="80" y1="230" x2="260" y2="230" className="bp-leg-x" />
        <line x1="260" y1="230" x2="260" y2="110" className="bp-leg-y" />
        <path d="M 250 230 L 250 220 L 260 220" className="bp-right" />
        <line x1="80" y1="230" x2="260" y2="110" className="bp-hyp" />
        <path d="M 120 230 A 40 40 0 0 0 113.3 207.8" className="bp-theta" />

        <text x="126" y="220" className="bp-lbl lime">θ</text>
        <text x="160" y="164" className="bp-lbl">d</text>
        <text x="170" y="250" className="bp-lbl lime">x = d cos θ</text>
        <text x="268" y="176" className="bp-lbl">y = d sin θ</text>
        <text x="222" y="90" className="bp-lbl small" textAnchor="end">(x, y)</text>

        <g transform="translate(260 110) rotate(-33.7)">
          <rect x="-20" y="-22" width="26" height="7" rx="3" className="bp-wheel" />
          <rect x="-20" y="15" width="26" height="7" rx="3" className="bp-wheel" />
          <rect x="-24" y="-16" width="40" height="32" rx="7" className="bp-body" />
          <rect x="-16" y="-8" width="14" height="16" rx="3" className="bp-panel" />
          <circle cx="8" cy="0" r="5" className="bp-eye" />
          <path d="M 20 -8 L 34 0 L 20 8 Z" className="bp-nose" />
        </g>
        <circle cx="80" cy="230" r="4" className="bp-origin" />
      </svg>
      <figcaption className="bp-cap top">FIG. 01 / ROBOT FRAME</figcaption>
      <figcaption className="bp-cap bottom">FRAMES LAB / R-02</figcaption>
    </figure>
  );
}
