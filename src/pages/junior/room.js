// Shared words and helpers for the Junior page room.
// Headings: 0 = up (door), 1 = right (window), 2 = down (back), 3 = left.

export const WALLS = ['the door wall', 'the window wall', 'the back wall', 'the left wall'];
export const WALL_SHORT = ['door wall', 'window wall', 'back wall', 'left wall'];
export const FACING_THING = ['the door', 'the window', 'the back wall', 'the left wall'];

// Wrap any whole number into 0..3.
export const wrap = (h) => ((h % 4) + 4) % 4;

// Which heading a cumulative rotation (in quarter turns of 90 degrees) points to.
export const headingOf = (turns) => wrap(turns);

// Turn count closest to `current` that points the same way as `heading`,
// so a reset never makes the robot spin round and round.
export const nearestTurns = (current, heading) =>
  heading + 4 * Math.round((current - heading) / 4);

// One tile forward in each heading: [column change, row change].
// Rows count up from the back wall (row 1) to the door wall (row 6).
export const STEP = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
];
