import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/* A small decorative 3D object for each workspace page.
   One mesh group per page, small canvas, dpr capped at 1.5.
   It is hidden from assistive tech and ignores the pointer. */

const METAL = {
  color: '#e4e4ea',
  metalness: 1,
  roughness: 0.16,
  envMapIntensity: 2.2,
  clearcoat: 1,
  clearcoatRoughness: 0.1,
};

const RED = {
  color: '#ff3b2b',
  emissive: '#ff3b2b',
  emissiveIntensity: 0.85,
  roughness: 0.35,
};

function StudioEnv() {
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

function Turntable({ reduced, children }) {
  const group = useRef();

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += Math.min(delta, 0.05) * 0.4;
    g.rotation.x = 0.16 + (reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.5) * 0.08);
    g.position.y = reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.7) * 0.03;
  });

  return <group ref={group}>{children}</group>;
}

function Knot() {
  return (
    <group rotation={[0.2, 0, 0.3]}>
      <mesh>
        <torusKnotGeometry args={[0.56, 0.15, 128, 16]} />
        <meshPhysicalMaterial {...METAL} />
      </mesh>
      <mesh position={[0.86, -0.6, 0.15]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial {...RED} />
      </mesh>
    </group>
  );
}

const SLABS = [
  { y: -0.42, ry: -0.32, rz: 0.03 },
  { y: 0, ry: 0.06, rz: -0.02 },
  { y: 0.42, ry: 0.34, rz: 0.02 },
];

function Slabs() {
  return (
    <group rotation={[0.5, 0, 0]}>
      {SLABS.map((slab, i) => (
        <mesh key={i} position={[0, slab.y, 0]} rotation={[0, slab.ry, slab.rz]}>
          <boxGeometry args={[0.92, 0.1, 1.16]} />
          <meshPhysicalMaterial {...METAL} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0.42, 0.06, 0.52]}>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial {...RED} />
      </mesh>
    </group>
  );
}

function Tools() {
  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[0.6, 1]} />
        <meshPhysicalMaterial {...METAL} roughness={0.22} flatShading />
      </mesh>
      <mesh rotation={[1.2, 0.2, 0]}>
        <torusGeometry args={[0.9, 0.022, 10, 96]} />
        <meshStandardMaterial color="#ff3b2b" emissive="#ff3b2b" emissiveIntensity={0.6} roughness={0.4} />
      </mesh>
      <mesh rotation={[0.2, 1.1, 0.6]}>
        <torusGeometry args={[0.82, 0.012, 8, 96]} />
        <meshStandardMaterial color="#c9c9d2" metalness={0.9} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Scene({ variant, reduced }) {
  return (
    <>
      <StudioEnv />
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={2.1} color="#fff4ee" />
      <directionalLight position={[-4, -2, -3]} intensity={0.9} color="#ffcfc7" />
      <Turntable reduced={reduced}>
        {variant === 'knowledge' ? <Slabs /> : variant === 'tools' ? <Tools /> : <Knot />}
      </Turntable>
    </>
  );
}

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function WorkspaceObject({ variant = 'assistant', className = '' }) {
  const [supported, setSupported] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    try {
      const probe = document.createElement('canvas');
      setSupported(Boolean(probe.getContext('webgl2') || probe.getContext('webgl')));
    } catch {
      setSupported(false);
    }
  }, []);

  return (
    <span className={`ws-3d ${className}`.trim()} aria-hidden="true">
      <span className="ws-3d-glow" />
      {supported && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0, 3.6], fov: 42, near: 0.1, far: 20 }}
              gl={{ alpha: true, antialias: true, stencil: false, powerPreference: 'low-power' }}
            >
              <Scene variant={variant} reduced={reduced} />
            </Canvas>
          </Suspense>
        </SceneBoundary>
      )}
    </span>
  );
}
