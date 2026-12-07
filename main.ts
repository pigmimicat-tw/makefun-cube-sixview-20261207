import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

// Deterministic search in the original and inverse states. Keep the shortest
// verified solution; count work instead of elapsed time so replay is identical.
const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const invertMoves = moves => moves.slice().reverse().map(m => 3 * Math.floor(m / 3) + 2 - m % 3);
const faceCycle = [1, 2, 0, 4, 5, 3];
const faces = 'URFDLB';
const normals = [[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
const positions = [];
for (let f=0; f<6; f++) for (let r=0;r<3;r++) for (let c=0;c<3;c++) {
  positions.push([[c-1,1,r-1],[1,1-r,1-c],[c-1,1-r,1],[c-1,-1,1-r],[-1,1-r,c-1],[1-c,1-r,-1]][f]);
}
const rotateVector = ([x,y,z]) => [y,z,x];
const keys = positions.map((p,i) => [...p,...normals[Math.floor(i/9)]].join(','));
const permutation = positions.map((p,i) => keys.indexOf([...rotateVector(p),...rotateVector(normals[Math.floor(i/9)])].join(',')));
function rotate(cube) {
  const old = cube.toFacelets(), out = Array(54);
  for(let i=0;i<54;i++) out[permutation[i]] = faces[faceCycle[faces.indexOf(old[i])]];
  const result = Cube.fromFacelets(out.join(''));
  if (!result) throw new Error('Rotation failed');
  return result;
}
function inverse(cube) {
  const out = new Cube();
  for (let i = 0; i < 8; i++) {
    out.cp[cube.cp[i]] = i;
    out.co[cube.cp[i]] = (3 - cube.co[i]) % 3;
  }
  for (let i = 0; i < 12; i++) {
    out.ep[cube.ep[i]] = i;
    out.eo[cube.ep[i]] = cube.eo[i];
  }
  return out;
}
initTables();
for (const id of readdirSync(input).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(input, id, 'cube.txt'), 'utf8').trim());
  if (!cube) throw new Error('Invalid cube: ' + id);
  let best = solve(cube, { maxLength: 22, first: true }).moves;
  if (!best) throw new Error('No baseline solution: ' + id);
  let view = cube, faceMap = [0,1,2,3,4,5];
  for(let axis=0;axis<3;axis++) {
    for (const backwards of [false, true]) {
      const result = solve(backwards ? inverse(view) : view,
        { maxLength: best.length - 1, nodes: 1500000 });
      const moves = result.moves && (backwards ? invertMoves(result.moves) : result.moves);
      const candidate = moves && moves.map(m => faceMap[Math.floor(m/3)]*3+m%3);
      if (candidate && candidate.length < best.length && cube.clone().apply(candidate).isSolved()) best = candidate;
    }
    view = rotate(view);
    faceMap = faceCycle.map((_,i) => faceMap[faceCycle.indexOf(i)]);
  }
  if (!cube.clone().apply(best).isSolved()) throw new Error('Solution verification failed: ' + id);
  mkdirSync(join(output, id), { recursive: true, mode: 0o755 });
  writeFileSync(join(output, id, 'solution.txt'), best.map(moveName).join(' ') + '\n', { mode: 0o644 });
}
