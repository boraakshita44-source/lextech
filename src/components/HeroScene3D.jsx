import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { studioState } from '../lib/studioStore.js';

/* --------------------------------------------------------------------------
   Card artwork. Everything is painted on small canvases so the scene needs no
   downloaded assets. Text inside the cards is decorative: the real copy of the
   page is HTML.
   -------------------------------------------------------------------------- */

const CARD_TEXTURE_WIDTH = 512;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function paperBase(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  roundRect(ctx, 0, 0, w, h, 26);
  ctx.clip();
}

function grain(ctx, w, h, amount = 0.05, step = 3) {
  ctx.save();
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const a = Math.random() * amount;
      ctx.fillStyle = `rgba(0,0,0,${a})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  ctx.restore();
}

function mark(ctx, x, y, size, color, paper) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = paper;
  ctx.lineWidth = size * 0.13;
  ctx.beginPath();
  ctx.moveTo(x + size * 0.28, y + size * 0.7);
  ctx.lineTo(x + size * 0.72, y + size * 0.3);
  ctx.stroke();
  ctx.restore();
}

function mono(ctx, text, x, y, color, size = 15, align = 'left', spacing = 3) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `500 ${size}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  // Letter spacing is not supported in all canvas builds; draw per character.
  const chars = String(text).split('');
  let total = 0;
  chars.forEach((c) => {
    total += ctx.measureText(c).width + spacing;
  });
  total -= spacing;
  let cx = align === 'right' ? x - total : align === 'center' ? x - total / 2 : x;
  chars.forEach((c) => {
    ctx.fillText(c, cx, y);
    cx += ctx.measureText(c).width + spacing;
  });
  ctx.restore();
}

function paintQuote(ctx, w, h) {
  paperBase(ctx, w, h);
  ctx.fillStyle = '#f4f2ee';
  ctx.fillRect(0, 0, w, h);
  grain(ctx, w, h, 0.06, 3);
  mark(ctx, 34, 34, 26, '#ff3b2b', '#f4f2ee');
  mono(ctx, '01 / 05', w - 34, 52, '#6a675f', 13, 'right');

  ctx.fillStyle = '#0b0b0b';
  ctx.font = 'italic 400 62px "Newsreader", Georgia, serif';
  const lines = ['Ask in your', 'own language.', 'Get sources', 'back.'];
  lines.forEach((line, i) => {
    ctx.fillText(line, 34, 250 + i * 66);
  });

  ctx.fillStyle = '#ff3b2b';
  ctx.fillRect(34, h - 96, 34, 3);
  mono(ctx, 'MULTILINGUAL RAG', 34, h - 58, '#4a4740', 13);
  ctx.restore();
}

function paintTerrain(ctx, w, h) {
  paperBase(ctx, w, h);
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#f2f2f0');
  sky.addColorStop(0.55, '#d9d9d6');
  sky.addColorStop(1, '#a9a9a5');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Horizontal scan lines keep the image reading as a technical plate.
  ctx.strokeStyle = 'rgba(20,20,20,0.07)';
  ctx.lineWidth = 1;
  for (let y = 40; y < h; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const ridges = [
    { base: 0.72, amp: 46, color: '#c4c4c0', seed: 1.4 },
    { base: 0.6, amp: 62, color: '#9c9c98', seed: 2.7 },
    { base: 0.46, amp: 86, color: '#6f6f6b', seed: 3.9 },
    { base: 0.3, amp: 110, color: '#3d3d3a', seed: 5.2 },
  ];

  ridges.forEach((ridge) => {
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 6) {
      const n =
        Math.sin(x * 0.011 + ridge.seed) * 0.55 +
        Math.sin(x * 0.024 + ridge.seed * 2.1) * 0.3 +
        Math.sin(x * 0.05 + ridge.seed * 3.3) * 0.15;
      const y = h * ridge.base - n * ridge.amp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = ridge.color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  grain(ctx, w, h, 0.09, 2);

  ctx.fillStyle = 'rgba(244,242,238,0.92)';
  ctx.fillRect(0, h - 92, w, 92);
  mono(ctx, 'KNOWLEDGE BASE', 34, h - 50, '#0b0b0b', 14);
  mono(ctx, '02 / 05', w - 34, 52, '#3d3d3a', 13, 'right');
  ctx.restore();
}

function paintWarm(ctx, w, h) {
  paperBase(ctx, w, h);
  const glow = ctx.createRadialGradient(w * 0.34, h * 0.3, 10, w * 0.5, h * 0.55, h * 0.9);
  glow.addColorStop(0, '#ffd7b0');
  glow.addColorStop(0.42, '#ff6a45');
  glow.addColorStop(1, '#c31c0f');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.52, w * 0.34, 0, Math.PI * 2);
  ctx.stroke();

  grain(ctx, w, h, 0.1, 2);
  mono(ctx, '03 / 05', w - 34, 52, 'rgba(255,255,255,0.85)', 13, 'right');
  mono(ctx, '8+ LANGUAGES', 34, h - 50, '#fff4ee', 14);
  ctx.restore();
}

function paintDark(ctx, w, h) {
  paperBase(ctx, w, h);
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#1b1b20');
  bg.addColorStop(1, '#0a0a0c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  grain(ctx, w, h, 0.12, 2);

  mark(ctx, 34, 34, 24, '#ff3b2b', '#0b0b0b');
  mono(ctx, '04 / 05', w - 34, 52, 'rgba(255,255,255,0.6)', 13, 'right');
  mono(ctx, 'EVIDENCE', 34, h - 50, 'rgba(255,255,255,0.75)', 14);
  ctx.restore();
}

function paintList(ctx, w, h) {
  paperBase(ctx, w, h);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  grain(ctx, w, h, 0.04, 3);

  mono(ctx, 'COVERED', 34, 66, '#6a675f', 13);
  mono(ctx, '05 / 05', w - 34, 66, '#6a675f', 13, 'right');

  const rows = ['Patents', 'Open source', 'Copyright & AI', 'Trade secrets', 'Data & AI'];
  rows.forEach((row, i) => {
    const y = 150 + i * 84;
    ctx.fillStyle = '#ff3b2b';
    ctx.beginPath();
    ctx.arc(38, y - 6, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0b0b0b';
    ctx.font = '500 27px Inter, "Helvetica Neue", Arial, sans-serif';
    ctx.fillText(row, 58, y);
    ctx.strokeStyle = 'rgba(11,11,11,0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(34, y + 30);
    ctx.lineTo(w - 34, y + 30);
    ctx.stroke();
  });
  ctx.restore();
}

/* --------------------------------------------------------------------------
   Card layout keyframes. p = page scroll progress (0..1).
   -------------------------------------------------------------------------- */

const CARD_LAYOUT = [
  {
    id: 'quote',
    w: 1.62,
    h: 2.16,
    paint: paintQuote,
    track: [
      { p: 0, x: 1.05, y: 0.55, z: -0.1, rx: -0.04, ry: -0.2, rz: -0.1, s: 0.95 },
      { p: 0.3, x: -1.55, y: 0.72, z: 2.5, rx: 0.02, ry: -0.5, rz: 0.08, s: 1.95 },
      { p: 0.5, x: -2.2, y: 0.2, z: -2.5, rx: 0.06, ry: 0.18, rz: 0.02, s: 0.6 },
      { p: 0.7, x: -2.3, y: 0.1, z: -3.4, rx: 0.04, ry: 0.24, rz: 0.02, s: 0.5 },
      { p: 0.9, x: -4.4, y: 0.9, z: -2.6, rx: 0.1, ry: 0.6, rz: 0.05, s: 0.7 },
    ],
  },
  {
    id: 'terrain',
    w: 1.5,
    h: 2,
    paint: paintTerrain,
    track: [
      { p: 0, x: 2.15, y: -0.05, z: -0.75, rx: 0.02, ry: -0.3, rz: 0.05, s: 0.85 },
      { p: 0.3, x: 1.55, y: -0.05, z: 2.2, rx: 0, ry: -0.62, rz: 0.02, s: 1.8 },
      { p: 0.5, x: -1.1, y: 0.2, z: -2.5, rx: 0.04, ry: 0.12, rz: 0.01, s: 0.6 },
      { p: 0.7, x: -1.15, y: 0.1, z: -3.4, rx: 0.03, ry: 0.16, rz: 0.01, s: 0.5 },
      { p: 0.9, x: -2.1, y: 1.35, z: -2.8, rx: 0.1, ry: 0.4, rz: 0.04, s: 0.66 },
    ],
  },
  {
    id: 'warm',
    w: 1.42,
    h: 1.9,
    paint: paintWarm,
    track: [
      { p: 0, x: 2.85, y: 0.9, z: -1.5, rx: -0.03, ry: -0.44, rz: -0.05, s: 0.76 },
      { p: 0.3, x: 3.9, y: 0.5, z: 1.6, rx: 0.02, ry: -0.7, rz: -0.02, s: 1.65 },
      { p: 0.5, x: 0, y: 0.2, z: -2.5, rx: 0.03, ry: 0.06, rz: 0, s: 0.6 },
      { p: 0.7, x: 0, y: 0.1, z: -3.4, rx: 0.02, ry: 0.08, rz: 0, s: 0.5 },
      { p: 0.9, x: 0.2, y: 1.9, z: -3.2, rx: 0.08, ry: 0.2, rz: 0, s: 0.64 },
    ],
  },
  {
    id: 'dark',
    w: 1.56,
    h: 2.08,
    paint: paintDark,
    track: [
      { p: 0, x: 0.72, y: -0.95, z: 0.55, rx: 0.05, ry: 0.16, rz: 0.12, s: 0.8 },
      { p: 0.3, x: -4, y: -0.7, z: 1.4, rx: 0.02, ry: 0.42, rz: 0.14, s: 1.7 },
      { p: 0.5, x: 1.1, y: 0.2, z: -2.5, rx: 0.03, ry: -0.05, rz: 0.01, s: 0.6 },
      { p: 0.7, x: 1.15, y: 0.1, z: -3.4, rx: 0.02, ry: -0.06, rz: 0.01, s: 0.5 },
      { p: 0.9, x: 2.5, y: 1.2, z: -3, rx: 0.06, ry: 0.15, rz: 0.02, s: 0.62 },
    ],
  },
  {
    id: 'list',
    w: 1.38,
    h: 1.84,
    paint: paintList,
    track: [
      { p: 0, x: 1.75, y: 1.25, z: -1.9, rx: -0.03, ry: -0.22, rz: 0.1, s: 0.6 },
      { p: 0.3, x: 2.4, y: 1.9, z: 0.6, rx: 0, ry: -0.4, rz: 0.08, s: 1.4 },
      { p: 0.5, x: 2.2, y: 0.2, z: -2.5, rx: 0.03, ry: -0.1, rz: -0.01, s: 0.6 },
      { p: 0.7, x: 2.3, y: 0.1, z: -3.4, rx: 0.02, ry: -0.14, rz: 0, s: 0.5 },
      { p: 0.9, x: 4.6, y: 0.6, z: -2.6, rx: 0.08, ry: -0.3, rz: 0, s: 0.6 },
    ],
  },
];

const RING_TRACK = [
  { p: 0, x: 1.65, y: 0.1, z: -2.6, rx: 1.35, ry: -0.35, rz: 0.12, s: 2.5, sx: 1 },
  { p: 0.3, x: -0.6, y: 0.2, z: -0.2, rx: 1.15, ry: -0.45, rz: 0.2, s: 4, sx: 1.05 },
  { p: 0.5, x: 0.2, y: 0.3, z: -3.2, rx: 1.3, ry: 0.2, rz: -0.1, s: 1.8, sx: 1 },
  { p: 0.7, x: 0.2, y: 0.2, z: -3.6, rx: 1.25, ry: 0.1, rz: 0.05, s: 1.6, sx: 1 },
  { p: 0.9, x: 0, y: 0.1, z: -0.4, rx: 1.2, ry: -0.1, rz: 0, s: 4.2, sx: 1.55 },
];

const CURSOR_TRACK = [
  { p: 0, x: -2.6, y: -1.35, z: 1.4, rx: 0, ry: 0, rz: 0.1, s: 1 },
  { p: 0.3, x: -3.1, y: -1.2, z: 1.9, rx: 0.1, ry: 0.2, rz: 0.05, s: 1.2 },
  { p: 0.5, x: 2.6, y: -1.5, z: 1.3, rx: -0.1, ry: -0.3, rz: 0.2, s: 1 },
  { p: 0.7, x: 2.9, y: -1.2, z: 0.8, rx: 0, ry: 0, rz: 0.15, s: 0.9 },
  { p: 0.9, x: -2.8, y: -1.4, z: 1.6, rx: 0, ry: 0, rz: 0.12, s: 1.1 },
];

const SAMPLE_KEYS = ['x', 'y', 'z', 'rx', 'ry', 'rz', 's', 'sx'];

// Writes into a reused object. Calling this every frame for every card must not
// allocate anything, or the garbage collector causes scroll stutter.
function sampleTrack(track, p, out) {
  let a = track[0];
  let b = track[track.length - 1];
  for (let i = 0; i < track.length - 1; i += 1) {
    if (p >= track[i].p && p <= track[i + 1].p) {
      a = track[i];
      b = track[i + 1];
      break;
    }
  }
  const span = Math.max(0.0001, b.p - a.p);
  const raw = p < a.p ? 0 : p > b.p ? 1 : (p - a.p) / span;
  const t = raw * raw * (3 - 2 * raw); // smoothstep
  for (let i = 0; i < SAMPLE_KEYS.length; i += 1) {
    const key = SAMPLE_KEYS[i];
    const from = a[key] || 0;
    const to = b[key] || 0;
    out[key] = from + (to - from) * t;
  }
  return out;
}

/* --------------------------------------------------------------------------
   Scene pieces
   -------------------------------------------------------------------------- */

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    const previous = scene.environment;
    scene.environment = target.texture;
    room.dispose?.();
    pmrem.dispose();
    return () => {
      scene.environment = previous;
      target.dispose();
    };
  }, [gl, scene]);

  return null;
}

function createCardAssets(config) {
  const width = CARD_TEXTURE_WIDTH;
  const height = Math.round((CARD_TEXTURE_WIDTH * config.h) / config.w);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    config.paint(ctx, width, height);
  };
  draw();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  return { texture, draw };
}

function MetalBlob() {
  const geometry = useMemo(() => {
    const geo = new THREE.SphereGeometry(0.55, 48, 48);
    const pos = geo.attributes.position;
    const vector = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += 1) {
      vector.fromBufferAttribute(pos, i);
      const bump =
        Math.sin(vector.x * 2.4) * Math.cos(vector.y * 2.1) * 0.06 +
        Math.sin(vector.z * 2.8 + 1.2) * 0.04;
      vector.multiplyScalar(1 + bump);
      pos.setXYZ(i, vector.x, vector.y, vector.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} position={[0.02, -0.06, 0.12]} scale={0.5}>
      <meshPhysicalMaterial
        color="#c9c9d2"
        metalness={1}
        roughness={0.06}
        envMapIntensity={2.4}
        clearcoat={1}
        clearcoatRoughness={0.05}
      />
    </mesh>
  );
}

function Card({ config, reducedMotion }) {
  const group = useRef();
  const material = useRef();
  const assets = useMemo(() => createCardAssets(config), [config]);
  const target = useRef({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1 });
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    let alive = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!alive) return;
        assets.draw();
        assets.texture.needsUpdate = true;
      });
    }
    return () => {
      alive = false;
      assets.texture.dispose();
    };
  }, [assets]);

  useFrame((state, delta) => {
    const group3d = group.current;
    if (!group3d) return;

    const sampled = sampleTrack(config.track, studioState.progress, target.current);

    const mobileScale = studioState.mobile ? 0.52 : 1;
    const tx = sampled.x * mobileScale + (studioState.mobile ? -0.35 : 0);
    const ty = sampled.y + (studioState.mobile ? 0.35 : 0);
    const tz = sampled.z;
    const ts = sampled.s * (studioState.mobile ? 0.85 : 1);

    const float = reducedMotion ? 0 : 1;
    const time = state.clock.elapsedTime;
    const bob = Math.sin(time * 0.7 + config.w) * 0.022 * float;
    const sway = Math.sin(time * 0.55 + config.h * 2) * 0.03 * float;

    target.current.x = tx + studioState.pointerX * 0.12 * float;
    target.current.y = ty + bob + studioState.pointerY * 0.08 * float;
    target.current.z = tz;
    target.current.rx = sampled.rx - studioState.pointerY * 0.05 * float;
    target.current.ry = sampled.ry + sway + studioState.pointerX * 0.09 * float;
    target.current.rz = sampled.rz;
    target.current.s = ts;

    const k = 1 - Math.exp(-9 * Math.min(delta, 0.05));
    group3d.position.lerp(tmp.set(target.current.x, target.current.y, target.current.z), k);
    group3d.rotation.x += (target.current.rx - group3d.rotation.x) * k;
    group3d.rotation.y += (target.current.ry - group3d.rotation.y) * k;
    group3d.rotation.z += (target.current.rz - group3d.rotation.z) * k;
    const nextScale = THREE.MathUtils.lerp(group3d.scale.x, target.current.s, k);
    group3d.scale.setScalar(nextScale);

    if (material.current) {
      const wanted = studioState.highlight === config.id ? 0.3 : 0;
      material.current.emissiveIntensity = THREE.MathUtils.lerp(
        material.current.emissiveIntensity,
        wanted,
        k
      );
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <planeGeometry args={[config.w, config.h, 1, 1]} />
        <meshStandardMaterial
          ref={material}
          map={assets.texture}
          transparent
          alphaTest={0.02}
          roughness={0.62}
          metalness={0.02}
          emissive="#ff3b2b"
          emissiveIntensity={0}
          side={THREE.DoubleSide}
        />
      </mesh>
      {config.id === 'dark' && <MetalBlob />}
    </group>
  );
}

function GlassRing({ reducedMotion }) {
  const mesh = useRef();
  const target = useRef({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 3, sx: 1 });
  const sampled = useRef({});
  const tmp = useMemo(() => new THREE.Vector3(), []);

  const geometry = useMemo(
    () => new THREE.TorusGeometry(1, 0.105, 14, studioState.mobile ? 72 : 120),
    []
  );

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, delta) => {
    const group = mesh.current;
    if (!group) return;

    const s = sampleTrack(RING_TRACK, studioState.progress, sampled.current);

    const field = studioState.mobile ? 0.62 : 1;
    const time = state.clock.elapsedTime;
    const swirl = reducedMotion ? 0 : Math.sin(time * 0.35) * 0.06;

    target.current.x = s.x * field + studioState.pointerX * 0.16;
    target.current.y = s.y + studioState.pointerY * 0.1;
    target.current.z = s.z;
    target.current.rx = s.rx + swirl;
    target.current.ry = s.ry - swirl * 0.6;
    target.current.rz = s.rz;
    target.current.s = s.s * field;
    target.current.sx = s.sx || 1;

    const k = 1 - Math.exp(-7 * Math.min(delta, 0.05));
    group.position.lerp(
      tmp.set(target.current.x, target.current.y, target.current.z),
      k
    );
    group.rotation.x += (target.current.rx - group.rotation.x) * k;
    group.rotation.y += (target.current.ry - group.rotation.y) * k;
    group.rotation.z += (target.current.rz - group.rotation.z) * k;
    group.scale.x = THREE.MathUtils.lerp(group.scale.x, target.current.s * target.current.sx, k);
    group.scale.y = THREE.MathUtils.lerp(group.scale.y, target.current.s, k);
    group.scale.z = THREE.MathUtils.lerp(group.scale.z, target.current.s, k);
  });

  // No transmission: a transmission material makes three.js render the whole
  // scene a second time every frame. A tinted, glossy mesh reads the same
  // and keeps the scroll smooth.
  return (
    <mesh ref={mesh} geometry={geometry}>
      <meshPhysicalMaterial
        color="#ffe6e1"
        roughness={0.06}
        metalness={0.15}
        clearcoat={1}
        clearcoatRoughness={0.05}
        iridescence={1}
        iridescenceIOR={1.32}
        iridescenceThicknessMinimum={120}
        iridescenceThicknessMaximum={520}
        envMapIntensity={2.4}
        transparent
        opacity={0.42}
        depthWrite={false}
      />
    </mesh>
  );
}

function GlassOrb() {
  const mesh = useRef();

  useFrame((state) => {
    const group = mesh.current;
    if (!group) return;
    const time = state.clock.elapsedTime;
    group.position.y = 1.55 + Math.sin(time * 0.6) * 0.05;
    group.position.x = 2.95 * (studioState.mobile ? 0.55 : 1) + studioState.pointerX * 0.2;
  });

  return (
    <mesh ref={mesh} position={[2.95, 1.55, 0.5]} scale={0.28}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshPhysicalMaterial
        color="#ffe9e4"
        roughness={0.02}
        clearcoat={1}
        iridescence={0.6}
        iridescenceIOR={1.3}
        envMapIntensity={2.2}
        opacity={0.5}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function ChromeCursor({ reducedMotion }) {
  const mesh = useRef();
  const sampledRef = useRef({});
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0, 1);
    shape.lineTo(0.26, 0.76);
    shape.lineTo(0.44, 1.1);
    shape.lineTo(0.62, 1.0);
    shape.lineTo(0.44, 0.66);
    shape.lineTo(0.76, 0.64);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelSize: 0.02,
      bevelThickness: 0.02,
      bevelSegments: 2,
      curveSegments: 4,
    });
    geo.center();
    geo.scale(0.5, 0.5, 0.5);
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, delta) => {
    const group = mesh.current;
    if (!group) return;

    const sampled = sampleTrack(CURSOR_TRACK, studioState.progress, sampledRef.current);
    const time = state.clock.elapsedTime;
    const drift = reducedMotion ? 0 : Math.sin(time * 0.8) * 0.05;

    const tx = sampled.x + studioState.pointerX * 0.35;
    const ty = sampled.y + studioState.pointerY * 0.25 + drift;
    const k = 1 - Math.exp(-8 * Math.min(delta, 0.05));

    group.position.x += (tx - group.position.x) * k;
    group.position.y += (ty - group.position.y) * k;
    group.position.z += (sampled.z - group.position.z) * k;
    group.rotation.z += (-0.45 + sampled.rz - group.rotation.z) * k;
    group.scale.setScalar(THREE.MathUtils.lerp(group.scale.x, sampled.s * (studioState.mobile ? 0.7 : 1), k));
  });

  return (
    <mesh ref={mesh} geometry={geometry}>
      <meshPhysicalMaterial
        color="#f2f2f4"
        metalness={1}
        roughness={0.16}
        envMapIntensity={2.2}
        clearcoat={1}
      />
    </mesh>
  );
}

function SceneContents({ active, reducedMotion }) {
  useFrame((state) => {
    // Gentle camera drift that also reacts to the pointer.
    const targetX = studioState.pointerX * 0.18;
    const targetY = studioState.pointerY * 0.12;
    state.camera.position.x += (targetX - state.camera.position.x) * 0.04;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <StudioEnvironment />
      <ambientLight intensity={0.85} />
      <directionalLight position={[3.5, 4.5, 4]} intensity={1.9} color="#fff3ec" />
      <directionalLight position={[-4, -2.5, -2]} intensity={0.7} color="#ffd3c8" />

      {CARD_LAYOUT.map((config) => (
        <Card key={config.id} config={config} reducedMotion={reducedMotion} />
      ))}
      <GlassRing reducedMotion={reducedMotion} />
      <GlassOrb />
      <ChromeCursor reducedMotion={reducedMotion} />
    </>
  );
}

export default function HeroScene3D({ active = true }) {
  const reducedMotion = studioState.reducedMotion;
  const [dpr, setDpr] = React.useState([1, 1.5]);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 860px)').matches;
    // Few CPU cores usually means a weaker GPU too, so render fewer pixels.
    const lowPower = (navigator.hardwareConcurrency || 8) <= 4;
    studioState.mobile = mobile;
    setDpr(mobile || lowPower ? [1, 1.25] : [1, 1.5]);
  }, []);

  return (
    <div className="studio-canvas" aria-hidden="true">
      <Canvas
        frameloop={active ? 'always' : 'demand'}
        camera={{ position: [0, 0, 6.4], fov: 38, near: 0.1, far: 40 }}
        dpr={dpr}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance', stencil: false }}
      >
        <SceneContents active={active} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
