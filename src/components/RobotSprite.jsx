// The robot drawn in the same style as the Robot in
// src/pages/highschool/RobotSimulator.jsx (same shapes and CSS classes),
// plus an orange chest arrow that shows the robot's front, like the
// paper arrow Danial holds in Video 1.
// Drawn facing RIGHT at (0, 0). Rotate the parent <g> to turn it.
export default function RobotSprite({ scale = 1, arrow = true }) {
  return (
    <g className="robot" transform={`scale(${scale})`}>
      <rect x="-9" y="-13" width="14" height="4" rx="1.5" className="wheel" />
      <rect x="-9" y="9" width="14" height="4" rx="1.5" className="wheel" />
      <rect x="-12" y="-10" width="22" height="20" rx="5" className="body" />
      {arrow && <path d="M -10 -2 H -5 V -5.5 L -0.5 0 L -5 5.5 V 2 H -10 Z" className="jr-chest-arrow" />}
      <circle cx="3" cy="0" r="3" className="eye" />
      <path d="M 12 -6 L 22 0 L 12 6 Z" className="nose" />
    </g>
  );
}
