export const toRad = (deg) => (deg * Math.PI) / 180;

/** Format a number to n decimals, never showing "-0.00". */
export function fmt(v, n = 2) {
  const s = v.toFixed(n);
  return Number(s) === 0 ? (0).toFixed(n) : s;
}

/** Final position after facing `deg` degrees and moving distance d from the origin. */
export function endPoint(d, deg) {
  return { x: d * Math.cos(toRad(deg)), y: d * Math.sin(toRad(deg)) };
}

/** Explain the signs of x and y for the quadrant the angle points into. */
export function quadrantNote(deg) {
  const a = ((deg % 360) + 360) % 360;
  if (a === 0) return 'θ = 0°: facing along the +x axis, so y = 0.';
  if (a === 90) return 'θ = 90°: facing straight up the +y axis, so x = 0.';
  if (a === 180) return 'θ = 180°: facing along the −x axis, so y = 0.';
  if (a === 270) return 'θ = 270°: facing straight down the −y axis, so x = 0.';
  if (a < 90) return 'Quadrant I: cos θ and sin θ are both positive, so x > 0 and y > 0.';
  if (a < 180) return 'Quadrant II: cos θ is negative, so the robot ends up on the left (x < 0).';
  if (a < 270) return 'Quadrant III: cos θ and sin θ are both negative, so x < 0 and y < 0.';
  return 'Quadrant IV: sin θ is negative, so the robot ends up below the x-axis (y < 0).';
}
