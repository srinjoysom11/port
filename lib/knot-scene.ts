import {
  Curve, DirectionalLight, Group, HemisphereLight, Mesh, MeshStandardMaterial, OrthographicCamera,
  PCFSoftShadowMap, Scene, SphereGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from "three";
import { STEPS_PER_STRAND, STRANDS, VERTICES, WORD } from "@/lib/knot";

const COLORS = ["#ff4a2e", "#12a866", "#8257ff", "#1f9dff"];
const TUBE = 0.29;
const SEGMENTS = 162;
const RADIAL = 20;
const CORNER = 0.4;

const vertices = VERTICES.map((p) => new Vector3(...p));

// Integer u is a vertex of the polygon; corners are rounded off symmetrically.
function pointAt(u: number) {
  const n = WORD.length;
  const nearest = Math.round(u);
  const offset = u - nearest;
  if (Math.abs(offset) < CORNER) {
    const corner = vertices[nearest % n];
    const before = vertices[(nearest - 1 + n) % n].clone().lerp(corner, 1 - CORNER);
    const after = corner.clone().lerp(vertices[(nearest + 1) % n], CORNER);
    const t = (offset + CORNER) / (2 * CORNER);
    return before
      .multiplyScalar((1 - t) ** 2)
      .addScaledVector(corner, 2 * t * (1 - t))
      .addScaledVector(after, t * t);
  }
  const i = Math.floor(u);
  return vertices[i].clone().lerp(vertices[i + 1], u - i);
}

class Strand extends Curve<Vector3> {
  constructor(private from: number) {
    super();
  }
  getPoint(t: number) {
    return pointAt(this.from + t * STEPS_PER_STRAND);
  }
  getPointAt(t: number) {
    return this.getPoint(t);
  }
  getTangentAt(t: number) {
    return this.getTangent(t);
  }
}

export interface KnotScene {
  turn: (dx: number, dy: number) => void;
  build: (steps: number) => void;
  dispose: () => void;
}

export function createKnotScene(canvas: HTMLCanvasElement): KnotScene {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const knot = new Group();
  const upright = new Group();
  upright.rotation.x = -Math.PI / 2; // lattice "up" is screen up
  knot.add(upright);
  scene.add(knot);

  const strands = COLORS.map((color, i) => {
    const material = new MeshStandardMaterial({ color, roughness: 0.42 });
    const curve = new Strand(i * STEPS_PER_STRAND);
    const mesh = new Mesh(new TubeGeometry(curve, SEGMENTS, TUBE, RADIAL), material);
    mesh.castShadow = mesh.receiveShadow = true;
    upright.add(mesh);
    return mesh;
  });
  const ball = new SphereGeometry(TUBE, 24, 16);
  const [startCap, endCap] = [0, 1].map(() => {
    const mesh = new Mesh(ball, strands[0].material);
    mesh.castShadow = true;
    upright.add(mesh);
    return mesh;
  });
  startCap.position.copy(pointAt(0));

  scene.add(new HemisphereLight("#ffffff", "#8d8aa8", 1.9));
  const key = new DirectionalLight("#ffffff", 2.3);
  key.position.set(-4, 9, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 5;
  key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 25 });
  scene.add(key);

  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 40);
  camera.position.z = 20;
  const radius = Math.max(...vertices.map((v) => v.length())) + TUBE;

  let frame = 0;
  let steps = reduced ? WORD.length : 0;
  const target = { yaw: 0.62, pitch: 0.52, steps: WORD.length };
  const now = { yaw: reduced ? 0.62 : -0.5, pitch: 0.52 };

  function render() {
    frame = 0;
    const ease = reduced ? 1 : 0.13;
    now.yaw += (target.yaw - now.yaw) * ease;
    now.pitch += (target.pitch - now.pitch) * ease;
    const gap = target.steps - steps;
    steps += reduced ? gap : Math.sign(gap) * Math.min(Math.abs(gap), 0.4);

    strands.forEach((mesh, i) => {
      const drawn = Math.min(1, Math.max(0, (steps - i * STEPS_PER_STRAND) / STEPS_PER_STRAND));
      mesh.geometry.setDrawRange(0, Math.round(SEGMENTS * drawn) * RADIAL * 6);
      mesh.visible = drawn > 0;
    });
    startCap.visible = endCap.visible = steps < WORD.length;
    if (endCap.visible) {
      const rounded = (Math.round((steps / STEPS_PER_STRAND) * SEGMENTS) * STEPS_PER_STRAND) / SEGMENTS;
      endCap.position.copy(pointAt(rounded));
      endCap.material = strands[Math.min(STRANDS - 1, Math.floor(steps / STEPS_PER_STRAND))].material;
    }

    knot.rotation.set(now.pitch, now.yaw, 0);
    renderer.render(scene, camera);
    const moving = Math.abs(target.yaw - now.yaw) + Math.abs(target.pitch - now.pitch) > 0.0008;
    if (moving || steps !== target.steps) request();
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  const resize = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    const unit = radius / (Math.min(width, height) * 0.56);
    camera.right = (width / 2) * unit;
    camera.top = (height / 2) * unit;
    camera.left = -camera.right;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    request();
  });
  resize.observe(canvas);

  return {
    turn(dx, dy) {
      target.yaw += dx;
      target.pitch = Math.max(-1.5, Math.min(1.5, target.pitch + dy));
      request();
    },
    build(next) {
      target.steps = next;
      request();
    },
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      strands.forEach((mesh) => {
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      ball.dispose();
      renderer.dispose();
    },
  };
}
