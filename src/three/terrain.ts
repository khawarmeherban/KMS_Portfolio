/**
 * Pure TypeScript procedural terrain math for the Karakoram 3D mountain range.
 * Zero external libraries — implements deterministic 2D value noise, 5-octave ridged
 * multifractal noise (for sharp alpine peaks), numerical terrain gradients (for the
 * apricot gradient-descent simulation), climbing route + tent coordinates, and
 * floating project diamond anchors.
 */
function hash2(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise2D(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function ridgedFbm(x: number, z: number): number {
  let sum = 0;
  let amp = 0.55;
  let freq = 0.22;
  let weight = 1;

  for (let i = 0; i < 5; i++) {
    const n = valueNoise2D(x * freq + 17.3, z * freq - 9.1) * 2 - 1;
    let ridge = 1 - Math.abs(n);
    ridge = ridge * ridge * weight;
    weight = Math.min(1, Math.max(0.2, ridge * 1.6));
    sum += ridge * amp;
    const nx = x * 0.8 - z * 0.6;
    const nz = x * 0.6 + z * 0.8;
    x = nx;
    z = nz;
    freq *= 2.02;
    amp *= 0.48;
  }

  return sum;
}

function pyramidPeak(
  x: number,
  z: number,
  cx: number,
  cz: number,
  height: number,
  radius: number,
  sharpness = 1.15
): number {
  const dx = x - cx;
  const dz = z - cz;
  const dist = Math.sqrt(dx * dx + dz * dz);
  const t = Math.max(0, 1 - dist / radius);
  const ridgeFacet = 1 + 0.14 * Math.cos(Math.atan2(dz, dx) * 3 + cx);
  return height * Math.pow(t, sharpness) * ridgeFacet;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export const TERRAIN_SIZE = 34;

export function getTerrainHeight(x: number, z: number): number {
  const r = Math.sqrt(x * x + z * z);
  const edgeFade = 1 - smoothstep(10.5, 16.5, r);
  if (edgeFade <= 0.0001) return 0;

  const mainSummit = pyramidPeak(x, z, 0, 0, 6.2, 8.8, 1.28);
  const eastPeak = pyramidPeak(x, z, 4.9, -2.2, 4.3, 6.4, 1.25);
  const westSpire = pyramidPeak(x, z, -5.1, 1.7, 3.9, 6.0, 1.3);
  const northPeak = pyramidPeak(x, z, -1.8, -4.9, 3.6, 5.8, 1.2);
  const southRidge = pyramidPeak(x, z, 2.7, 4.5, 2.9, 5.4, 1.15);

  const peaks = Math.max(mainSummit, eastPeak, westSpire, northPeak, southRidge);
  const blendedPeaks =
    peaks +
    0.16 * (eastPeak + westSpire + northPeak + southRidge - peaks * 0.35);

  const ridgedDetail = ridgedFbm(x, z) * (1.35 + peaks * 0.24);
  const raw = Math.max(0, blendedPeaks + ridgedDetail - 0.55);

  return raw * edgeFade;
}

export function getTerrainGradient(x: number, z: number): { gx: number; gz: number } {
  const eps = 0.08;
  const hx1 = getTerrainHeight(x + eps, z);
  const hx0 = getTerrainHeight(x - eps, z);
  const hz1 = getTerrainHeight(x, z + eps);
  const hz0 = getTerrainHeight(x, z - eps);
  return {
    gx: (hx1 - hx0) / (2 * eps),
    gz: (hz1 - hz0) / (2 * eps),
  };
}

export interface Point3 {
  x: number;
  y: number;
  z: number;
}

export function findSummitPoint(): Point3 {
  let bestX = 0;
  let bestZ = 0;
  let bestY = -Infinity;

  for (let x = -2; x <= 2; x += 0.12) {
    for (let z = -2; z <= 2; z += 0.12) {
      const h = getTerrainHeight(x, z);
      if (h > bestY) {
        bestY = h;
        bestX = x;
        bestZ = z;
      }
    }
  }

  return { x: bestX, y: bestY, z: bestZ };
}

export function buildClimbingRoute(
  tentCount: number,
  precomputedSummit?: Point3
): {
  routePoints: Point3[];
  tentPositions: Point3[];
} {
  const summit = precomputedSummit ?? findSummitPoint();
  const routePoints: Point3[] = [];
  const totalSteps = 84;

  for (let i = 0; i <= totalSteps; i++) {
    const t = i / totalSteps;
    const baseAngle = 0.58 + (1 - t) * 1.15;
    const radius = (1 - t) * 9.8;
    const switchback = Math.sin(t * Math.PI * 5) * 0.55 * (1 - t * 0.75);
    const x = summit.x + Math.cos(baseAngle) * radius + Math.cos(baseAngle + 1.57) * switchback;
    const z = summit.z + Math.sin(baseAngle) * radius + Math.sin(baseAngle + 1.57) * switchback;
    const y = getTerrainHeight(x, z) + 0.09;
    routePoints.push({ x, y, z });
  }

  const tentPositions: Point3[] = [];
  for (let i = 0; i < tentCount; i++) {
    const frac = 0.14 + (i / Math.max(1, tentCount - 1)) * 0.72;
    const idx = Math.min(routePoints.length - 1, Math.round(frac * (routePoints.length - 1)));
    const pt = routePoints[idx];
    tentPositions.push({ x: pt.x, y: pt.y - 0.04, z: pt.z });
  }

  return { routePoints, tentPositions };
}

export function getProjectDiamondAnchors(count: number): Point3[] {
  const baseAnchors: Array<[number, number, number]> = [
    [-4.8, 1.5, 1.35],
    [4.7, -2.1, 1.4],
    [-1.9, -4.6, 1.3],
    [2.9, 4.2, 1.35],
    [-3.1, 4.1, 1.25],
    [3.8, 1.4, 1.3],
    [-5.6, -2.2, 1.35],
    [1.6, -5.2, 1.3],
    [5.8, 2.3, 1.25],
    [-0.7, 5.4, 1.25],
  ];

  const anchors: Point3[] = [];
  for (let i = 0; i < count; i++) {
    const [x, z, hover] = baseAnchors[i % baseAnchors.length];
    const y = getTerrainHeight(x, z) + hover;
    anchors.push({ x, y, z });
  }
  return anchors;
}
