// The 36-step polygon of type 5_2 from the paper: one letter per unit step
// (east/west, north/south, up/down).
export const WORD = "eeennuwwwwssseennwuueedddnnuuswsswdd";
export const STRANDS = 4;
export const STEPS_PER_STRAND = WORD.length / STRANDS;

type Point = [number, number, number];

const STEP: Record<string, Point> = {
  e: [1, 0, 0], w: [-1, 0, 0],
  n: [0, 1, 0], s: [0, -1, 0],
  u: [0, 0, 1], d: [0, 0, -1],
};

export const VERTICES: Point[] = (() => {
  const points: Point[] = [[0, 0, 0]];
  for (const letter of WORD) {
    const [x, y, z] = points[points.length - 1];
    const [dx, dy, dz] = STEP[letter];
    points.push([x + dx, y + dy, z + dz]);
  }
  const mid = [0, 1, 2].map((axis) => {
    const values = points.map((p) => p[axis]);
    return (Math.min(...values) + Math.max(...values)) / 2;
  });
  return points.map((p) => [p[0] - mid[0], p[1] - mid[1], p[2] - mid[2]]);
})();
