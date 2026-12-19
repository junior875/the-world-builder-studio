import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, useReducedMotion, type MotionValue } from 'framer-motion';
import * as THREE from 'three';

/*
 * The hero's network sphere: nodes spread evenly over a sphere, linked to
 * their neighbours. On load it blooms out of its core; data pulses then hop
 * from node to node along the links, like packets through a distributed
 * system; and the nodes under the cursor light up and lean toward it.
 *
 * Everything per frame happens in useFrame on preallocated buffers: no React
 * render, no allocation.
 */

const NODE_COUNT = 110;
const RADIUS = 2;
const LINK_DISTANCE = 0.95;
const PULSE_COUNT = 18;
const BASE_COLOR = '#1D9E75';

const SHELLS = [
  { radius: 2.0, segments: 32, opacity: 0.07, spinY: 0.1, spinX: 0 },
  { radius: 2.1, segments: 20, opacity: 0.035, spinY: -0.07, spinX: 0.04 },
  { radius: 2.2, segments: 14, opacity: 0.018, spinY: 0, spinX: 0 },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (from: number, to: number, v: number) => {
  const x = clamp01((v - from) / (to - from));
  return x * x * (3 - 2 * x);
};
const easeOutExpo = (v: number) => (v >= 1 ? 1 : 1 - Math.pow(2, -10 * v));
const easeOutBack = (v: number) => {
  const c1 = 1.15;
  const p = v - 1;
  return 1 + (c1 + 1) * p * p * p + c1 * p * p;
};

interface Graph {
  targets: THREE.Vector3[];
  /** Line vertices as node indices: [a, b, a, b, ...]. */
  pairs: number[];
  neighbors: number[][];
  delays: number[];
}

function buildGraph(): Graph {
  // Fibonacci sphere, lightly jittered: even coverage that still looks organic.
  const targets: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < NODE_COUNT; i++) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const p = new THREE.Vector3(Math.cos(golden * i) * ring, y, Math.sin(golden * i) * ring);
    p.x += (Math.random() - 0.5) * 0.14;
    p.y += (Math.random() - 0.5) * 0.14;
    p.z += (Math.random() - 0.5) * 0.14;
    targets.push(p.normalize().multiplyScalar(RADIUS));
  }

  const pairs: number[] = [];
  const neighbors: number[][] = targets.map(() => []);
  for (let i = 0; i < NODE_COUNT; i++) {
    for (let j = i + 1; j < NODE_COUNT; j++) {
      if (targets[i].distanceTo(targets[j]) < LINK_DISTANCE) {
        pairs.push(i, j);
        neighbors[i].push(j);
        neighbors[j].push(i);
      }
    }
  }

  const delays = targets.map(() => 0.1 + Math.random() * 0.5);
  return { targets, pairs, neighbors, delays };
}

/** Soft round sprite, so points render as glowing dots instead of squares. */
function makeDotTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.3, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.22)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

interface Pulse {
  from: number;
  to: number;
  prev: number;
  t: number;
  speed: number;
}

function nextHop(neighbors: number[], avoid: number) {
  if (neighbors.length === 0) return -1;
  if (neighbors.length === 1) return neighbors[0];
  let pick = neighbors[(Math.random() * neighbors.length) | 0];
  if (pick === avoid) pick = neighbors[(Math.random() * neighbors.length) | 0];
  return pick;
}

interface CoreProps {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  dark: boolean;
  reduce: boolean;
}

const SphereCore = ({ pointerX, pointerY, dark, reduce }: CoreProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const shellRefs = useRef<Array<THREE.Mesh | null>>([]);
  const startRef = useRef<number | null>(null);

  const graph = useMemo(buildGraph, []);
  const dot = useMemo(makeDotTexture, []);

  const { nodeGeo, lineGeo, pulseGeo } = useMemo(() => {
    const dynamic = (count: number) =>
      new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage);
    const nodes = new THREE.BufferGeometry();
    nodes.setAttribute('position', dynamic(NODE_COUNT));
    nodes.setAttribute('color', dynamic(NODE_COUNT));
    const lines = new THREE.BufferGeometry();
    lines.setAttribute('position', dynamic(graph.pairs.length));
    lines.setAttribute('color', dynamic(graph.pairs.length));
    const pulses = new THREE.BufferGeometry();
    pulses.setAttribute('position', dynamic(PULSE_COUNT));
    return { nodeGeo: nodes, lineGeo: lines, pulseGeo: pulses };
  }, [graph]);

  const { nodeMat, lineMat, pulseMat } = useMemo(
    () => ({
      nodeMat: new THREE.PointsMaterial({
        size: 0.085, map: dot, vertexColors: true, transparent: true, depthWrite: false, opacity: 0,
      }),
      lineMat: new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, opacity: 0 }),
      pulseMat: new THREE.PointsMaterial({ size: 0.17, map: dot, transparent: true, depthWrite: false, opacity: 0 }),
    }),
    [dot],
  );

  const palette = useMemo(
    () => ({ base: new THREE.Color(BASE_COLOR), hot: new THREE.Color(dark ? '#C8FFE9' : '#0A5A40') }),
    [dark],
  );

  useEffect(() => {
    // Additive light reads as a glow on the dark theme but washes out on the light one.
    pulseMat.color.set(dark ? '#9BFFD6' : '#0C6B4B');
    pulseMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    pulseMat.needsUpdate = true;
  }, [dark, pulseMat]);

  useEffect(
    () => () => {
      [nodeGeo, lineGeo, pulseGeo, nodeMat, lineMat, pulseMat, dot].forEach((o) => o.dispose());
    },
    [nodeGeo, lineGeo, pulseGeo, nodeMat, lineMat, pulseMat, dot],
  );

  const pulses = useMemo<Pulse[]>(() => {
    const linked = graph.neighbors.flatMap((n, i) => (n.length ? [i] : []));
    if (linked.length === 0) return [];
    return Array.from({ length: PULSE_COUNT }, () => {
      const from = linked[(Math.random() * linked.length) | 0];
      return { from, to: nextHop(graph.neighbors[from], -1), prev: -1, t: Math.random(), speed: 0.7 + Math.random() * 0.9 };
    });
  }, [graph]);

  const scratch = useMemo(
    () => ({
      current: graph.targets.map(() => new THREE.Vector3()),
      heat: new Float32Array(NODE_COUNT),
      v: new THREE.Vector3(),
      c: new THREE.Color(),
    }),
    [graph],
  );

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const vp = state.viewport;
    // Wide screens: smaller, to the right of the headline and cropped by the
    // edge, so it frames the copy instead of sitting under it.
    // Judged by CSS width: the hero is often taller than the window, so the
    // canvas aspect ratio says little about the room beside the copy.
    const wide = state.size.width >= 960;
    const baseX = wide ? vp.width * 0.27 : 0;
    group.scale.setScalar(wide ? THREE.MathUtils.clamp(0.62 + (state.size.width - 960) / 2400, 0.62, 0.85) : 0.7);

    if (startRef.current === null) {
      startRef.current = state.clock.elapsedTime;
      group.position.x = baseX;
    }
    const t = reduce ? 60 : state.clock.elapsedTime - startRef.current;
    const dt = Math.min(delta, 0.05);
    const { current, heat, v, c } = scratch;
    const { base, hot } = palette;

    // Pointer over the hero, -0.5..0.5; the canvas covers the hero.
    const px = pointerX.get();
    const py = pointerY.get();

    // Frame-rate independent easing toward the targets.
    const kRot = 1 - Math.exp(-2.2 * dt);
    const kPos = 1 - Math.exp(-3 * dt);
    const spin = reduce ? 0 : t * 0.07;
    group.rotation.y += (spin + px * 0.7 + window.scrollY * 0.0014 - group.rotation.y) * kRot;
    group.rotation.x += (py * 0.4 - group.rotation.x) * kRot;
    group.position.x += (baseX + px * 0.35 - group.position.x) * kPos;
    group.position.y += (-py * 0.25 - group.position.y) * kPos;
    group.updateMatrixWorld();

    const aspect = state.size.width / Math.max(state.size.height, 1);
    const ndcX = px * 2;
    const ndcY = -py * 2;
    const heatRate = 1 - Math.exp(-8 * dt);

    const pos = nodeGeo.attributes.position.array as Float32Array;
    const col = nodeGeo.attributes.color.array as Float32Array;
    for (let i = 0; i < NODE_COUNT; i++) {
      const bloom = reduce ? 1 : easeOutBack(clamp01((t - graph.delays[i]) / 1.5));
      const p = current[i].copy(graph.targets[i]).multiplyScalar(bloom);

      // Distance to the cursor on screen; nodes on the far side barely react.
      v.copy(p).applyMatrix4(group.matrixWorld);
      const facing = v.z > 0 ? 1 : 0.25;
      v.project(state.camera);
      const dx = (v.x - ndcX) * aspect;
      const dy = v.y - ndcY;
      const near = (1 - smoothstep(0, 0.38, Math.sqrt(dx * dx + dy * dy))) * facing;
      heat[i] += (near - heat[i]) * heatRate;
      if (!reduce) p.addScaledVector(graph.targets[i], heat[i] * 0.09);

      pos[i * 3] = p.x;
      pos[i * 3 + 1] = p.y;
      pos[i * 3 + 2] = p.z;
      c.copy(base).lerp(hot, heat[i]);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    const linePos = lineGeo.attributes.position.array as Float32Array;
    const lineCol = lineGeo.attributes.color.array as Float32Array;
    for (let e = 0; e < graph.pairs.length; e++) {
      const n = graph.pairs[e];
      const p = current[n];
      linePos[e * 3] = p.x;
      linePos[e * 3 + 1] = p.y;
      linePos[e * 3 + 2] = p.z;
      lineCol[e * 3] = col[n * 3];
      lineCol[e * 3 + 1] = col[n * 3 + 1];
      lineCol[e * 3 + 2] = col[n * 3 + 2];
    }

    const pulsePos = pulseGeo.attributes.position.array as Float32Array;
    for (let i = 0; i < pulses.length; i++) {
      const pulse = pulses[i];
      if (!reduce) pulse.t += dt * pulse.speed * 1.5;
      if (pulse.t >= 1) {
        pulse.t -= 1;
        pulse.prev = pulse.from;
        pulse.from = pulse.to;
        const hop = nextHop(graph.neighbors[pulse.from], pulse.prev);
        pulse.to = hop === -1 ? pulse.from : hop;
        pulse.speed = 0.7 + Math.random() * 0.9;
      }
      v.copy(current[pulse.from]).lerp(current[pulse.to], pulse.t);
      pulsePos[i * 3] = v.x;
      pulsePos[i * 3 + 1] = v.y;
      pulsePos[i * 3 + 2] = v.z;
    }

    for (let s = 0; s < SHELLS.length; s++) {
      const mesh = shellRefs.current[s];
      if (!mesh) continue;
      const k = reduce ? 1 : easeOutExpo(clamp01((t - 0.05 - s * 0.12) / 1.8));
      mesh.scale.setScalar(0.35 + 0.65 * k);
      mesh.rotation.y = t * SHELLS[s].spinY;
      mesh.rotation.x = t * SHELLS[s].spinX;
      (mesh.material as THREE.MeshBasicMaterial).opacity = SHELLS[s].opacity * k;
    }

    nodeMat.opacity = smoothstep(0.05, 0.6, t) * (0.88 + Math.sin(t * 1.6) * 0.08);
    lineMat.opacity = smoothstep(0.9, 2.3, t) * (0.2 + Math.sin(t * 1.1) * 0.035);
    pulseMat.opacity = reduce ? 0 : smoothstep(1.8, 2.6, t) * 0.9;

    nodeGeo.attributes.position.needsUpdate = true;
    nodeGeo.attributes.color.needsUpdate = true;
    lineGeo.attributes.position.needsUpdate = true;
    lineGeo.attributes.color.needsUpdate = true;
    pulseGeo.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      {SHELLS.map((shell, i) => (
        <mesh key={i} ref={(m) => { shellRefs.current[i] = m; }} scale={0.35}>
          <sphereGeometry args={[shell.radius, shell.segments, shell.segments]} />
          <meshBasicMaterial color={BASE_COLOR} wireframe transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
      <lineSegments geometry={lineGeo} material={lineMat} frustumCulled={false} />
      <points geometry={nodeGeo} material={nodeMat} frustumCulled={false} />
      <points geometry={pulseGeo} material={pulseMat} frustumCulled={false} />
    </group>
  );
};

interface HeroSphereProps {
  /** Pointer over the hero section, -0.5..0.5 on each axis. */
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  dark?: boolean;
}

const HeroSphere = ({ pointerX, pointerY, dark = true }: HeroSphereProps) => {
  const reduce = useReducedMotion() ?? false;
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    // Pause rendering off screen instead of unmounting: remounting would
    // rebuild the WebGL context and replay the intro every time.
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.4, ease: 'easeOut' }}
    >
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.5], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <SphereCore pointerX={pointerX} pointerY={pointerY} dark={dark} reduce={reduce} />
      </Canvas>
    </motion.div>
  );
};

export default HeroSphere;
