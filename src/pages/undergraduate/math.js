import { fmt, toRad } from '../highschool/math.js';

export { fmt, toRad };

/**
 * A pose holds everything the page needs:
 *   tx, ty  robot position on the map (frame A)
 *   theta   robot heading in degrees
 *   bx, by  cup position seen by the robot (frame B): bx ahead, by to the left
 */

/** R(θ) applied to a vector given in frame B. */
export function rotate(deg, bx, by) {
  const c = Math.cos(toRad(deg));
  const s = Math.sin(toRad(deg));
  return { x: c * bx - s * by, y: s * bx + c * by };
}

/** Full frame change: p^A = R p^B + t. */
export function toMap({ tx, ty, theta, bx, by }) {
  const r = rotate(theta, bx, by);
  return { x: r.x + tx, y: r.y + ty };
}

/** Like fmt, but wraps negatives in brackets so they read well inside a sum or product. */
export function par(v, n = 2) {
  const s = fmt(v, n);
  return s.startsWith('-') ? `(${s})` : s;
}

/** Describe what the columns of R say about the robot's axes. */
export function axesNote(deg) {
  const a = ((deg % 360) + 360) % 360;
  if (a === 0) return 'θ = 0°: R is the identity matrix. Frames A and B point the same way.';
  if (a === 90) return 'θ = 90°: the robot\'s x-axis points along +y on the map, and its y-axis along −x.';
  if (a === 180) return 'θ = 180°: both of the robot\'s axes point opposite to the map axes.';
  if (a === 270) return 'θ = 270°: the robot\'s x-axis points along −y on the map, and its y-axis along +x.';
  const c = fmt(Math.cos(toRad(a)));
  const s = fmt(Math.sin(toRad(a)));
  const ns = fmt(-Math.sin(toRad(a)));
  return `Columns of R: the robot's x-axis points along (${c}, ${s}) and its y-axis along (${ns}, ${c}).`;
}
