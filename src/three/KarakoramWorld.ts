/**
 * Continuous full-screen 3D Karakoram mountain engine.
 * Library: three (plain Three.js, lazy-loaded via dynamic import) — chosen over
 * heavier React 3D wrappers for minimal bundle size and full control over:
 * - Custom GLSL topographic contour shader with smooth radial edge fade
 * - Real-time gradient descent apricot particle + trail (click mountain to restart)
 * - Summit climbing route with 1 stylized 3D tent per experience entry
 * - Floating 3D octahedron diamonds (1 per project, highlighted on card hover)
 * - Vertex-animated waving flag on the summit, falling snow (day), and stars (night)
 * - Smooth scroll-choreographed camera keyframes + drag-to-rotate controls
 */
import * as THREE from 'three';
import {
  TERRAIN_SIZE,
  buildClimbingRoute,
  findSummitPoint,
  getProjectDiamondAnchors,
  getTerrainGradient,
  getTerrainHeight,
  type Point3,
} from './terrain';

export type ThemeMode = 'day' | 'night';

interface CameraKeyframe {
  azimuth: number;
  distance: number;
  height: number;
  lookY: number;
  shiftX: number;
  shiftY: number;
}

const DESKTOP_KEYFRAMES: CameraKeyframe[] = [
  // 0: Hero — sweeping 3/4 peak view, mountain shifted right so left text stays clear
  { azimuth: 0.42, distance: 17.5, height: 8.6, lookY: 2.9, shiftX: -2.4, shiftY: -0.2 },
  // 1: Projects — elevated panoramic orbit showcasing floating diamonds
  { azimuth: 1.45, distance: 18.8, height: 10.6, lookY: 2.8, shiftX: 0.6, shiftY: 0.4 },
  // 2: Experience — mountain shifted right with climbing route & tents facing camera
  { azimuth: 1.05, distance: 15.6, height: 7.8, lookY: 2.6, shiftX: -3.2, shiftY: -0.1 },
  // 3: Skills — crisp side-ridge traverse shifted subtly left
  { azimuth: 2.48, distance: 17.2, height: 8.8, lookY: 2.9, shiftX: 2.2, shiftY: 0.1 },
  // 4: About — broad alpine massif view from the north-west
  { azimuth: 3.65, distance: 18.4, height: 9.2, lookY: 2.8, shiftX: -1.8, shiftY: 0.2 },
  // 5: Contact — close-up on the summit & waving flag
  { azimuth: 4.65, distance: 9.2, height: 8.1, lookY: 6.3, shiftX: -1.7, shiftY: 0.35 },
];

const MOBILE_KEYFRAMES: CameraKeyframe[] = [
  // 0: Hero on phones — mountain sits cleanly below the hero text
  { azimuth: 0.42, distance: 19.8, height: 8.2, lookY: 4.5, shiftX: 0, shiftY: 1.85 },
  // 1: Projects
  { azimuth: 1.45, distance: 21.0, height: 10.8, lookY: 3.1, shiftX: 0, shiftY: 0.4 },
  // 2: Experience
  { azimuth: 1.05, distance: 18.5, height: 8.4, lookY: 3.0, shiftX: 0, shiftY: 0.2 },
  // 3: Skills
  { azimuth: 2.48, distance: 20.0, height: 9.2, lookY: 3.0, shiftX: 0, shiftY: 0.2 },
  // 4: About
  { azimuth: 3.65, distance: 20.5, height: 9.5, lookY: 3.0, shiftX: 0, shiftY: 0.2 },
  // 5: Contact — close on summit
  { azimuth: 4.65, distance: 11.2, height: 8.6, lookY: 6.5, shiftX: 0, shiftY: 0.4 },
];

const THEME_PALETTES = {
  day: {
    bg: new THREE.Color('#eef4f5'),
    rockLow: new THREE.Color('#bfd3d7'),
    rockMid: new THREE.Color('#86a9b2'),
    snow: new THREE.Color('#f7fbfc'),
    contour: new THREE.Color('#00707c'),
    teal: new THREE.Color('#00707c'),
    apricot: new THREE.Color('#f2a93b'),
    sunColor: new THREE.Color('#ffffff'),
    ambientColor: new THREE.Color('#cfe4e8'),
  },
  night: {
    bg: new THREE.Color('#07181e'),
    rockLow: new THREE.Color('#0d242c'),
    rockMid: new THREE.Color('#193b47'),
    snow: new THREE.Color('#44707c'),
    contour: new THREE.Color('#52c7cf'),
    teal: new THREE.Color('#52c7cf'),
    apricot: new THREE.Color('#ffbd57'),
    sunColor: new THREE.Color('#9ee3e8'),
    ambientColor: new THREE.Color('#143540'),
  },
};

const TERRAIN_VERT = `
  varying float vHeight;
  varying float vRadius;
  varying vec3 vNormalDir;
  varying vec3 vWorldPos;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vHeight = position.y;
    vRadius = length(position.xz);
    vNormalDir = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const TERRAIN_FRAG = `
  uniform vec3 uBgColor;
  uniform vec3 uRockLow;
  uniform vec3 uRockMid;
  uniform vec3 uSnow;
  uniform vec3 uContourColor;
  uniform vec3 uLightDir;
  uniform float uContourOpacity;

  varying float vHeight;
  varying float vRadius;
  varying vec3 vNormalDir;

  float contourBand(float h, float stepSize, float thickness) {
    float coord = h / stepSize;
    float dist = abs(fract(coord - 0.5) - 0.5) / max(fwidth(coord), 0.0001);
    return 1.0 - smoothstep(0.0, thickness, dist);
  }

  void main() {
    float slope = 1.0 - clamp(vNormalDir.y, 0.0, 1.0);
    float diffuse = clamp(dot(normalize(vNormalDir), normalize(uLightDir)), 0.0, 1.0);
    float light = 0.52 + 0.48 * diffuse;

    vec3 baseColor = mix(uRockLow, uRockMid, smoothstep(0.4, 3.6, vHeight));
    float snowMask = smoothstep(3.2, 5.4, vHeight) * (1.0 - smoothstep(0.32, 0.68, slope));
    baseColor = mix(baseColor, uSnow, snowMask * 0.85);
    baseColor *= light;

    float minorLine = contourBand(vHeight, 0.42, 1.15) * 0.34;
    float majorLine = contourBand(vHeight, 1.68, 1.45) * 0.72;
    float contour = clamp(minorLine + majorLine, 0.0, 1.0) * smoothstep(0.18, 0.75, vHeight);

    vec3 shaded = mix(baseColor, uContourColor, contour * uContourOpacity);

    float edgeFade = smoothstep(11.5, 16.4, vRadius);
    vec3 finalColor = mix(shaded, uBgColor, edgeFade);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function createCircularParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.75)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(c);
}

function createTentMesh(
  tealColor: THREE.Color,
  sharedBodyGeom: THREE.ExtrudeGeometry,
  sharedRidgeGeom: THREE.BoxGeometry,
  sharedRidgeMat: THREE.MeshBasicMaterial
): { group: THREE.Group; bodyMat: THREE.MeshStandardMaterial } {
  const group = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: tealColor.clone(),
    roughness: 0.55,
    metalness: 0.1,
    flatShading: true,
  });

  const body = new THREE.Mesh(sharedBodyGeom, bodyMat);
  body.name = 'tentBody';
  group.add(body);

  const ridge = new THREE.Mesh(sharedRidgeGeom, sharedRidgeMat);
  ridge.position.set(0, 0.32, 0);
  group.add(ridge);

  return { group, bodyMat };
}

export interface KarakoramWorldOptions {
  canvas: HTMLCanvasElement;
  theme: ThemeMode;
  projectCount: number;
  experienceCount: number;
  reducedMotion: boolean;
}

export class KarakoramWorld {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private worldGroup: THREE.Group;

  private terrainMesh!: THREE.Mesh;
  private terrainMat!: THREE.ShaderMaterial;

  private gdMarker!: THREE.Mesh;
  private gdMarkerMat!: THREE.MeshStandardMaterial;
  private gdTrailLine!: THREE.Line;
  private gdTrailMat!: THREE.LineBasicMaterial;
  private gdTrailPositions: Float32Array;
  private gdPos = { x: 1.2, z: 0.9 };
  private gdTrailCount = 0;
  private gdStallTimer = 0;
  private gdSeedIdx = 0;
  private readonly gdMaxPoints = 220;

  private routeLineMat!: THREE.LineBasicMaterial;
  private tents: Array<{ group: THREE.Group; bodyMat: THREE.MeshStandardMaterial }> = [];
  private activeExperience = -1;

  private diamonds: Array<{ mesh: THREE.Mesh; baseY: number; phase: number }> = [];
  private highlightedProject = -1;

  private flagMesh!: THREE.Mesh;
  private flagMat!: THREE.MeshStandardMaterial;
  private flagPoleMat!: THREE.MeshStandardMaterial;
  private flagBasePositions!: Float32Array;
  private summit: Point3;

  private snowPoints!: THREE.Points;
  private snowMat!: THREE.PointsMaterial;
  private starPoints!: THREE.Points;
  private starMat!: THREE.PointsMaterial;
  private particleTex: THREE.CanvasTexture;

  private dirLight: THREE.DirectionalLight;
  private ambLight: THREE.AmbientLight;

  private canvas: HTMLCanvasElement;
  private theme: ThemeMode;
  private themeMix = 0;
  private targetThemeMix = 0;
  private themeDirty = true;
  private reducedMotion: boolean;
  private isMobile: boolean;
  private contextLost = false;
  private resizeTimer = 0;

  // Scratch math objects to prevent per-frame GC allocations
  private readonly tmpBg = new THREE.Color();
  private readonly tmpTeal = new THREE.Color();
  private readonly tmpApricot = new THREE.Color();
  private readonly tmpCamTarget = new THREE.Vector3();
  private readonly tmpLookTarget = new THREE.Vector3();

  private scrollProgress = 0;
  private smoothScroll = 0;
  private dragYaw = 0;
  private targetDragYaw = 0;
  private dragPitch = 0;
  private targetDragPitch = 0;

  private isPointerDown = false;
  private didDrag = false;
  private pointerStartX = 0;
  private pointerStartY = 0;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2();

  private rafId = 0;
  private clock = new THREE.Clock();
  private disposed = false;

  private currentLookAt = new THREE.Vector3(0, 2.8, 0);
  private currentCamPos = new THREE.Vector3(0, 9, 18);

  constructor(options: KarakoramWorldOptions) {
    this.canvas = options.canvas;
    this.theme = options.theme;
    this.themeMix = options.theme === 'night' ? 1 : 0;
    this.targetThemeMix = this.themeMix;
    this.reducedMotion = options.reducedMotion;
    this.isMobile = window.innerWidth < 768;

    this.scene = new THREE.Scene();
    const initialBg = THEME_PALETTES[this.theme].bg.clone();
    this.scene.background = initialBg;

    this.camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      120
    );

    this.renderer = new THREE.WebGLRenderer({
      canvas: options.canvas,
      antialias: !this.isMobile,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.worldGroup = new THREE.Group();
    this.scene.add(this.worldGroup);

    this.ambLight = new THREE.AmbientLight(THEME_PALETTES[this.theme].ambientColor, 0.85);
    this.scene.add(this.ambLight);

    this.dirLight = new THREE.DirectionalLight(THEME_PALETTES[this.theme].sunColor, 1.25);
    this.dirLight.position.set(12, 18, 10);
    this.scene.add(this.dirLight);

    this.summit = findSummitPoint();
    this.gdTrailPositions = new Float32Array(this.gdMaxPoints * 3);
    this.particleTex = createCircularParticleTexture();

    this.buildTerrain();
    this.buildGradientDescent();
    this.buildClimbingRouteAndTents(options.experienceCount);
    this.buildProjectDiamonds(options.projectCount);
    this.buildSummitFlag();
    this.buildAtmosphere();

    this.snapCameraToKeyframe(0);
    this.bindEvents();
    this.start();
  }

  private buildTerrain() {
    const segments = this.isMobile ? 76 : 104;
    const geom = new THREE.PlaneGeometry(TERRAIN_SIZE, TERRAIN_SIZE, segments, segments);
    geom.rotateX(-Math.PI / 2);

    const pos = geom.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, getTerrainHeight(x, z));
    }
    geom.computeVertexNormals();

    const palette = THEME_PALETTES[this.theme];
    this.terrainMat = new THREE.ShaderMaterial({
      vertexShader: TERRAIN_VERT,
      fragmentShader: TERRAIN_FRAG,
      uniforms: {
        uBgColor: { value: palette.bg.clone() },
        uRockLow: { value: palette.rockLow.clone() },
        uRockMid: { value: palette.rockMid.clone() },
        uSnow: { value: palette.snow.clone() },
        uContourColor: { value: palette.contour.clone() },
        uLightDir: { value: new THREE.Vector3(0.55, 0.82, 0.45).normalize() },
        uContourOpacity: { value: this.theme === 'night' ? 0.62 : 0.48 },
      },
    });

    this.terrainMesh = new THREE.Mesh(geom, this.terrainMat);
    this.worldGroup.add(this.terrainMesh);
  }

  private buildGradientDescent() {
    const apricot = THEME_PALETTES[this.theme].apricot;
    this.gdMarkerMat = new THREE.MeshStandardMaterial({
      color: apricot.clone(),
      emissive: apricot.clone(),
      emissiveIntensity: 0.32,
      roughness: 0.3,
      metalness: 0.15,
    });
    this.gdMarker = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 16), this.gdMarkerMat);
    this.worldGroup.add(this.gdMarker);

    const trailGeom = new THREE.BufferGeometry();
    trailGeom.setAttribute('position', new THREE.BufferAttribute(this.gdTrailPositions, 3));
    trailGeom.setDrawRange(0, 0);

    this.gdTrailMat = new THREE.LineBasicMaterial({
      color: apricot.clone(),
      transparent: true,
      opacity: 0.92,
    });
    this.gdTrailLine = new THREE.Line(trailGeom, this.gdTrailMat);
    this.worldGroup.add(this.gdTrailLine);

    this.resetGradientDescent(0.75, 0.65);
  }

  private resetGradientDescent(x: number, z: number) {
    this.gdPos.x = x;
    this.gdPos.z = z;
    this.gdTrailCount = 0;
    this.gdStallTimer = 0;
    this.pushTrailPoint(x, getTerrainHeight(x, z) + 0.16, z);
  }

  private pushTrailPoint(x: number, y: number, z: number) {
    if (this.gdTrailCount >= this.gdMaxPoints) return;
    const idx = this.gdTrailCount * 3;
    this.gdTrailPositions[idx] = x;
    this.gdTrailPositions[idx + 1] = y;
    this.gdTrailPositions[idx + 2] = z;
    this.gdTrailCount++;

    const attr = this.gdTrailLine.geometry.attributes.position as THREE.BufferAttribute;
    attr.needsUpdate = true;
    this.gdTrailLine.geometry.setDrawRange(0, this.gdTrailCount);
    this.gdMarker.position.set(x, y, z);
  }

  private buildClimbingRouteAndTents(experienceCount: number) {
    const { routePoints, tentPositions } = buildClimbingRoute(experienceCount, this.summit);
    const palette = THEME_PALETTES[this.theme];

    const routeVectors = routePoints.map((p) => new THREE.Vector3(p.x, p.y, p.z));
    const routeGeom = new THREE.BufferGeometry().setFromPoints(routeVectors);
    this.routeLineMat = new THREE.LineBasicMaterial({
      color: palette.teal.clone(),
      transparent: true,
      opacity: 0.85,
    });
    const routeLine = new THREE.Line(routeGeom, this.routeLineMat);
    this.worldGroup.add(routeLine);

    // Share identical tent geometries & ridge material across all camps
    const tentShape = new THREE.Shape();
    tentShape.moveTo(-0.22, 0);
    tentShape.lineTo(0, 0.32);
    tentShape.lineTo(0.22, 0);
    tentShape.closePath();
    const sharedBodyGeom = new THREE.ExtrudeGeometry(tentShape, {
      depth: 0.42,
      bevelEnabled: false,
    });
    sharedBodyGeom.translate(0, 0, -0.21);
    const sharedRidgeGeom = new THREE.BoxGeometry(0.03, 0.03, 0.44);
    const sharedRidgeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    tentPositions.forEach((pt, idx) => {
      const tent = createTentMesh(palette.teal, sharedBodyGeom, sharedRidgeGeom, sharedRidgeMat);
      tent.group.position.set(pt.x, pt.y, pt.z);
      tent.group.rotation.y = Math.atan2(pt.x, pt.z) + idx * 0.4;
      this.worldGroup.add(tent.group);
      this.tents.push(tent);
    });
  }

  private buildProjectDiamonds(projectCount: number) {
    const anchors = getProjectDiamondAnchors(projectCount);
    const palette = THEME_PALETTES[this.theme];
    const sharedDiamondGeom = new THREE.OctahedronGeometry(0.4, 0);

    anchors.forEach((pt, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: palette.teal.clone(),
        emissive: palette.teal.clone(),
        emissiveIntensity: 0.12,
        roughness: 0.25,
        metalness: 0.35,
        flatShading: true,
      });

      const mesh = new THREE.Mesh(sharedDiamondGeom, mat);
      mesh.position.set(pt.x, pt.y, pt.z);
      this.worldGroup.add(mesh);
      this.diamonds.push({ mesh, baseY: pt.y, phase: idx * 1.15 });

      const groundY = getTerrainHeight(pt.x, pt.z);
      const tetherGeom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(pt.x, groundY + 0.05, pt.z),
        new THREE.Vector3(pt.x, pt.y - 0.38, pt.z),
      ]);
      const tetherMat = new THREE.LineBasicMaterial({
        color: palette.teal.clone(),
        transparent: true,
        opacity: 0.35,
      });
      this.worldGroup.add(new THREE.Line(tetherGeom, tetherMat));
    });
  }

  private buildSummitFlag() {
    const palette = THEME_PALETTES[this.theme];
    const poleHeight = 1.45;
    this.flagPoleMat = new THREE.MeshStandardMaterial({
      color: palette.teal.clone(),
      roughness: 0.4,
      metalness: 0.5,
    });
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.035, poleHeight, 8),
      this.flagPoleMat
    );
    pole.position.set(this.summit.x, this.summit.y + poleHeight * 0.5 - 0.08, this.summit.z);
    this.worldGroup.add(pole);

    const flagGeom = new THREE.PlaneGeometry(0.95, 0.54, 12, 6);
    flagGeom.translate(0.475, 0, 0);
    this.flagBasePositions = new Float32Array(
      (flagGeom.attributes.position as THREE.BufferAttribute).array
    );

    this.flagMat = new THREE.MeshStandardMaterial({
      color: palette.apricot.clone(),
      emissive: palette.apricot.clone(),
      emissiveIntensity: 0.16,
      roughness: 0.5,
      side: THREE.DoubleSide,
    });

    this.flagMesh = new THREE.Mesh(flagGeom, this.flagMat);
    this.flagMesh.position.set(
      this.summit.x,
      this.summit.y + poleHeight - 0.34,
      this.summit.z
    );
    this.worldGroup.add(this.flagMesh);
  }

  private buildAtmosphere() {
    const snowCount = this.isMobile ? 240 : 560;
    const snowPos = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPos[i * 3] = (Math.random() - 0.5) * 32;
      snowPos[i * 3 + 1] = Math.random() * 18 + 1;
      snowPos[i * 3 + 2] = (Math.random() - 0.5) * 32;
    }
    const snowGeom = new THREE.BufferGeometry();
    snowGeom.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    this.snowMat = new THREE.PointsMaterial({
      color: 0xffffff,
      map: this.particleTex,
      size: 0.24,
      transparent: true,
      opacity: this.theme === 'day' ? 0.72 : 0,
      depthWrite: false,
    });
    this.snowPoints = new THREE.Points(snowGeom, this.snowMat);
    this.scene.add(this.snowPoints);

    const starCount = this.isMobile ? 320 : 820;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.15 + Math.random() * 0.85);
      const r = 34 + Math.random() * 18;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi) + 2;
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeom = new THREE.BufferGeometry();
    starGeom.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starMat = new THREE.PointsMaterial({
      color: 0xe6f1f2,
      map: this.particleTex,
      size: 0.28,
      transparent: true,
      opacity: this.theme === 'night' ? 0.85 : 0,
      depthWrite: false,
    });
    this.starPoints = new THREE.Points(starGeom, this.starMat);
    this.scene.add(this.starPoints);
  }

  private getInterpolatedKeyframe(progress: number): CameraKeyframe {
    const frames = this.isMobile ? MOBILE_KEYFRAMES : DESKTOP_KEYFRAMES;
    const clamped = Math.max(0, Math.min(frames.length - 1, progress));
    const idx = Math.min(frames.length - 2, Math.floor(clamped));
    const rawT = clamped - idx;
    const t = rawT * rawT * (3 - 2 * rawT);
    const a = frames[idx];
    const b = frames[idx + 1];

    return {
      azimuth: THREE.MathUtils.lerp(a.azimuth, b.azimuth, t),
      distance: THREE.MathUtils.lerp(a.distance, b.distance, t),
      height: THREE.MathUtils.lerp(a.height, b.height, t),
      lookY: THREE.MathUtils.lerp(a.lookY, b.lookY, t),
      shiftX: THREE.MathUtils.lerp(a.shiftX, b.shiftX, t),
      shiftY: THREE.MathUtils.lerp(a.shiftY, b.shiftY, t),
    };
  }

  private snapCameraToKeyframe(progress: number) {
    const kf = this.getInterpolatedKeyframe(progress);
    const angle = kf.azimuth + this.dragYaw;
    const x = Math.sin(angle) * kf.distance;
    const z = Math.cos(angle) * kf.distance;
    this.currentCamPos.set(x, kf.height + this.dragPitch, z);
    this.currentLookAt.set(0, kf.lookY, 0);
    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentLookAt);
  }

  public setTheme(theme: ThemeMode) {
    this.theme = theme;
    this.targetThemeMix = theme === 'night' ? 1 : 0;
    this.themeDirty = true;
    if (this.reducedMotion) this.renderOnce();
  }

  public setScrollProgress(progress: number) {
    this.scrollProgress = progress;
    if (this.reducedMotion) this.renderOnce();
  }

  public setHighlightedProject(index: number) {
    this.highlightedProject = index;
    if (this.reducedMotion) this.renderOnce();
  }

  public setActiveExperience(index: number) {
    this.activeExperience = index;
    if (this.reducedMotion) this.renderOnce();
  }

  private isInteractiveTarget(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) return false;
    return Boolean(
      target.closest(
        'a, button, input, textarea, select, label, [role="dialog"], [data-no-canvas-drag="true"]'
      )
    );
  }

  private onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (this.isInteractiveTarget(e.target)) return;
    this.isPointerDown = true;
    this.didDrag = false;
    this.pointerStartX = e.clientX;
    this.pointerStartY = e.clientY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
  };

  private onPointerMove = (e: PointerEvent) => {
    if (!this.isPointerDown) return;
    const dx = e.clientX - this.lastPointerX;
    const dy = e.clientY - this.lastPointerY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;

    if (
      Math.abs(e.clientX - this.pointerStartX) > 6 ||
      Math.abs(e.clientY - this.pointerStartY) > 6
    ) {
      this.didDrag = true;
    }

    if (this.didDrag) {
      this.targetDragYaw -= dx * 0.0055;
      this.targetDragPitch = THREE.MathUtils.clamp(
        this.targetDragPitch + dy * 0.015,
        -2.2,
        3.2
      );
    }
  };

  private onPointerUp = (e: PointerEvent) => {
    if (!this.isPointerDown) return;
    this.isPointerDown = false;

    if (!this.didDrag && !this.isInteractiveTarget(e.target)) {
      this.tryRestartGradientDescentAtScreen(e.clientX, e.clientY);
    }
  };

  private tryRestartGradientDescentAtScreen(clientX: number, clientY: number) {
    this.pointerNdc.x = (clientX / window.innerWidth) * 2 - 1;
    this.pointerNdc.y = -(clientY / window.innerHeight) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObject(this.terrainMesh, false);
    if (hits.length > 0) {
      const localPt = this.worldGroup.worldToLocal(hits[0].point.clone());
      if (Math.hypot(localPt.x, localPt.z) < 12.5) {
        this.resetGradientDescent(localPt.x, localPt.z);
      }
    }
  }

  private applyResize = () => {
    if (this.disposed) return;
    this.isMobile = window.innerWidth < 768;
    this.camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    if (this.reducedMotion) this.renderOnce();
  };

  private onResize = () => {
    if (this.resizeTimer) window.clearTimeout(this.resizeTimer);
    this.resizeTimer = window.setTimeout(this.applyResize, 100);
  };

  private onVisibilityChange = () => {
    if (this.disposed || this.reducedMotion) return;
    if (document.hidden) {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    } else if (!this.contextLost && !this.rafId) {
      this.clock.getDelta();
      this.startLoop();
    }
  };

  private onContextLost = (e: Event) => {
    e.preventDefault();
    this.contextLost = true;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  };

  private onContextRestored = () => {
    this.contextLost = false;
    this.themeDirty = true;
    if (this.reducedMotion) {
      this.renderOnce();
    } else if (!document.hidden && !this.rafId) {
      this.clock.getDelta();
      this.startLoop();
    }
  };

  private bindEvents() {
    window.addEventListener('pointerdown', this.onPointerDown, { passive: true });
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    window.addEventListener('pointerup', this.onPointerUp, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    this.canvas.addEventListener('webglcontextlost', this.onContextLost, false);
    this.canvas.addEventListener('webglcontextrestored', this.onContextRestored, false);
  }

  private updateThemeInterpolation(dt: number) {
    const diff = this.targetThemeMix - this.themeMix;
    if (!this.themeDirty && Math.abs(diff) <= 0.001) {
      return;
    }

    if (this.reducedMotion || Math.abs(diff) <= 0.001) {
      this.themeMix = this.targetThemeMix;
      this.themeDirty = false;
    } else {
      this.themeMix += diff * Math.min(1, dt * 5.5);
    }

    const day = THEME_PALETTES.day;
    const night = THEME_PALETTES.night;
    const m = this.themeMix;

    this.tmpBg.copy(day.bg).lerp(night.bg, m);
    if (this.scene.background instanceof THREE.Color) {
      this.scene.background.copy(this.tmpBg);
    } else {
      this.scene.background = this.tmpBg.clone();
    }
    this.terrainMat.uniforms.uBgColor.value.copy(this.tmpBg);
    this.terrainMat.uniforms.uRockLow.value.copy(day.rockLow).lerp(night.rockLow, m);
    this.terrainMat.uniforms.uRockMid.value.copy(day.rockMid).lerp(night.rockMid, m);
    this.terrainMat.uniforms.uSnow.value.copy(day.snow).lerp(night.snow, m);
    this.terrainMat.uniforms.uContourColor.value.copy(day.contour).lerp(night.contour, m);
    this.terrainMat.uniforms.uContourOpacity.value = THREE.MathUtils.lerp(0.48, 0.64, m);

    this.tmpTeal.copy(day.teal).lerp(night.teal, m);
    this.tmpApricot.copy(day.apricot).lerp(night.apricot, m);

    this.gdMarkerMat.color.copy(this.tmpApricot);
    this.gdMarkerMat.emissive.copy(this.tmpApricot);
    this.gdTrailMat.color.copy(this.tmpApricot);
    this.routeLineMat.color.copy(this.tmpTeal);
    this.flagMat.color.copy(this.tmpApricot);
    this.flagMat.emissive.copy(this.tmpApricot);
    this.flagPoleMat.color.copy(this.tmpTeal);

    this.dirLight.color.copy(day.sunColor).lerp(night.sunColor, m);
    this.ambLight.color.copy(day.ambientColor).lerp(night.ambientColor, m);

    this.snowMat.opacity = (1 - m) * 0.72;
    this.starMat.opacity = m * 0.85;
  }

  private updateGradientDescent(dt: number) {
    if (this.reducedMotion) return;

    const { gx, gz } = getTerrainGradient(this.gdPos.x, this.gdPos.z);
    const gradMag = Math.hypot(gx, gz);
    const radius = Math.hypot(this.gdPos.x, this.gdPos.z);

    if (gradMag < 0.04 || radius > 12.2 || this.gdTrailCount >= this.gdMaxPoints - 1) {
      this.gdStallTimer += dt;
      if (this.gdStallTimer > 1.8) {
        this.gdSeedIdx = (this.gdSeedIdx + 1) % 6;
        const seeds: Array<[number, number]> = [
          [0.75, 0.65],
          [-0.85, 0.55],
          [4.3, -1.8],
          [-4.4, 1.3],
          [-1.3, -4.1],
          [0.35, -0.9],
        ];
        const [sx, sz] = seeds[this.gdSeedIdx];
        this.resetGradientDescent(sx, sz);
      }
      return;
    }

    const lr = Math.min(0.42, 0.24 / Math.max(0.35, gradMag));
    this.gdPos.x -= gx * lr * dt * 3.4;
    this.gdPos.z -= gz * lr * dt * 3.4;
    const ny = getTerrainHeight(this.gdPos.x, this.gdPos.z) + 0.16;

    const lastIdx = Math.max(0, (this.gdTrailCount - 1) * 3);
    const dx = this.gdPos.x - this.gdTrailPositions[lastIdx];
    const dz = this.gdPos.z - this.gdTrailPositions[lastIdx + 2];
    if (dx * dx + dz * dz > 0.018) {
      this.pushTrailPoint(this.gdPos.x, ny, this.gdPos.z);
    } else {
      this.gdMarker.position.set(this.gdPos.x, ny, this.gdPos.z);
    }
  }

  private updateAnimatedProps(elapsed: number, dt: number) {
    const day = THEME_PALETTES.day;
    const night = THEME_PALETTES.night;
    this.tmpTeal.copy(day.teal).lerp(night.teal, this.themeMix);
    this.tmpApricot.copy(day.apricot).lerp(night.apricot, this.themeMix);
    const damp = this.reducedMotion ? 1 : Math.min(1, dt * 8);

    this.diamonds.forEach((d, idx) => {
      const isHighlighted = idx === this.highlightedProject;
      const targetScale = isHighlighted ? 1.55 : 1.0;
      d.mesh.scale.setScalar(THREE.MathUtils.lerp(d.mesh.scale.x, targetScale, damp));

      if (!this.reducedMotion) {
        d.mesh.position.y = d.baseY + Math.sin(elapsed * 2.1 + d.phase) * 0.18;
        d.mesh.rotation.y += dt * (isHighlighted ? 2.4 : 0.75);
      }

      const mat = d.mesh.material as THREE.MeshStandardMaterial;
      const targetColor = isHighlighted ? this.tmpApricot : this.tmpTeal;
      mat.color.lerp(targetColor, damp);
      mat.emissive.lerp(targetColor, damp);
      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        isHighlighted ? 0.45 : 0.12,
        damp
      );
    });

    this.tents.forEach((tent, idx) => {
      const isActive = idx === this.activeExperience;
      const targetScale = isActive ? 1.42 : 1.0;
      tent.group.scale.setScalar(THREE.MathUtils.lerp(tent.group.scale.x, targetScale, damp));
      tent.bodyMat.color.lerp(isActive ? this.tmpApricot : this.tmpTeal, damp);
    });

    if (!this.reducedMotion && this.flagMesh) {
      const attr = this.flagMesh.geometry.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < attr.count; i++) {
        const bx = this.flagBasePositions[i * 3];
        const by = this.flagBasePositions[i * 3 + 1];
        const pin = bx / 0.95;
        arr[i * 3 + 2] = Math.sin(bx * 6.5 - elapsed * 6.2 + by * 2.0) * 0.11 * pin;
      }
      attr.needsUpdate = true;
    }

    if (!this.reducedMotion && this.snowMat.opacity > 0.01) {
      const attr = this.snowPoints.geometry.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < attr.count; i++) {
        arr[i * 3 + 1] -= dt * (1.1 + (i % 5) * 0.18);
        arr[i * 3] += Math.sin(elapsed * 0.6 + i) * dt * 0.18;
        if (arr[i * 3 + 1] < 0) {
          arr[i * 3 + 1] = 18;
        }
      }
      attr.needsUpdate = true;
    }

    if (!this.reducedMotion && this.starMat.opacity > 0.01) {
      this.starPoints.rotation.y += dt * 0.012;
    }
  }

  private updateCamera(dt: number) {
    const damp = this.reducedMotion ? 1 : Math.min(1, dt * 5.2);
    this.smoothScroll = THREE.MathUtils.lerp(this.smoothScroll, this.scrollProgress, damp);
    this.dragYaw = THREE.MathUtils.lerp(this.dragYaw, this.targetDragYaw, damp);
    this.dragPitch = THREE.MathUtils.lerp(this.dragPitch, this.targetDragPitch, damp);

    const kf = this.getInterpolatedKeyframe(this.smoothScroll);
    const angle = kf.azimuth + this.dragYaw;

    const rightX = Math.cos(angle);
    const rightZ = -Math.sin(angle);

    const lookX = rightX * kf.shiftX;
    const lookZ = rightZ * kf.shiftX;
    const lookY = kf.lookY + kf.shiftY;

    const camX = lookX + Math.sin(angle) * kf.distance;
    const camZ = lookZ + Math.cos(angle) * kf.distance;
    const camY = kf.height + this.dragPitch;

    this.tmpCamTarget.set(camX, camY, camZ);
    this.tmpLookTarget.set(lookX, lookY, lookZ);
    this.currentCamPos.lerp(this.tmpCamTarget, damp);
    this.currentLookAt.lerp(this.tmpLookTarget, damp);

    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentLookAt);
  }

  private renderOnce() {
    if (this.disposed || this.contextLost) return;
    this.updateThemeInterpolation(1);
    this.updateCamera(1);
    this.updateAnimatedProps(0, 1);
    this.renderer.render(this.scene, this.camera);
  }

  private startLoop() {
    const tick = () => {
      if (this.disposed || this.contextLost || document.hidden) {
        this.rafId = 0;
        return;
      }
      this.rafId = requestAnimationFrame(tick);
      const dt = Math.min(this.clock.getDelta(), 0.05);
      const elapsed = this.clock.elapsedTime;

      this.updateThemeInterpolation(dt);
      this.updateCamera(dt);
      this.updateGradientDescent(dt);
      this.updateAnimatedProps(elapsed, dt);

      this.renderer.render(this.scene, this.camera);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private start() {
    if (this.reducedMotion) {
      this.renderOnce();
      return;
    }
    this.startLoop();
  }

  public dispose() {
    this.disposed = true;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.resizeTimer) {
      window.clearTimeout(this.resizeTimer);
      this.resizeTimer = 0;
    }
    window.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('resize', this.onResize);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost, false);
    this.canvas.removeEventListener('webglcontextrestored', this.onContextRestored, false);

    // Dispose all geometries and materials across the scene graph to prevent GPU memory leaks
    const disposedGeoms = new Set<THREE.BufferGeometry>();
    const disposedMats = new Set<THREE.Material>();
    this.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry && !disposedGeoms.has(mesh.geometry)) {
        mesh.geometry.dispose();
        disposedGeoms.add(mesh.geometry);
      }
      const mat = mesh.material;
      if (Array.isArray(mat)) {
        for (const m of mat) {
          if (m && !disposedMats.has(m)) {
            m.dispose();
            disposedMats.add(m);
          }
        }
      } else if (mat && !disposedMats.has(mat)) {
        mat.dispose();
        disposedMats.add(mat);
      }
    });

    this.particleTex.dispose();
    this.renderer.dispose();
  }
}
