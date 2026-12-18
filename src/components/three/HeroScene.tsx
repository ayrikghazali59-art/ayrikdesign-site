import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';

type Variant = 'mobile' | 'tablet' | 'desktop';

interface SceneLayout {
  z: number;
  fov: number;
  brandScale: number;
  brandY: number;
  ringScale: number;
  knot: [number, number, number];
  knotScale: number;
  ico: [number, number, number];
  icoRadius: number;
  octa: [number, number, number];
  octaRadius: number;
  torus: [number, number, number];
  torusScale: number;
  shards: { pos: [number, number, number]; scale: number; kind: 'tetra' | 'box' | 'octa'; metal: boolean }[];
  particles: number;
}

/** Three tuned layouts: the 3D scene stays light and readable on every screen size. */
const LAYOUTS: Record<Variant, SceneLayout> = {
  desktop: {
    z: 9.8,
    fov: 38,
    brandScale: 0.95,
    brandY: 1.02,
    ringScale: 1,
    knot: [-3.55, 0.35, -1.2],
    knotScale: 0.6,
    ico: [3.5, 0.95, -0.6],
    icoRadius: 0.74,
    octa: [-3.05, -1.55, -1.6],
    octaRadius: 0.46,
    torus: [3.35, -1.25, -1.8],
    torusScale: 0.92,
    shards: [
      { pos: [-4.35, 1.55, -2.2], scale: 0.24, kind: 'octa', metal: true },
      { pos: [4.25, 0.05, -1.4], scale: 0.17, kind: 'tetra', metal: true },
      { pos: [2.35, 2.05, -3], scale: 0.15, kind: 'box', metal: false },
      { pos: [-2.45, -1.95, -3], scale: 0.14, kind: 'tetra', metal: false },
    ],
    particles: 320,
  },
  tablet: {
    z: 10.4,
    fov: 39,
    brandScale: 0.82,
    brandY: 1.32,
    ringScale: 0.86,
    knot: [-3.0, 0.35, -1.4],
    knotScale: 0.46,
    ico: [3.05, 0.95, -0.7],
    icoRadius: 0.56,
    octa: [-2.75, -1.5, -1.6],
    octaRadius: 0.38,
    torus: [2.9, -1.25, -1.8],
    torusScale: 0.72,
    shards: [
      { pos: [-3.55, 1.45, -2.2], scale: 0.18, kind: 'octa', metal: true },
      { pos: [3.5, 0.05, -1.4], scale: 0.14, kind: 'tetra', metal: true },
    ],
    particles: 200,
  },
  mobile: {
    z: 11.5,
    fov: 42,
    brandScale: 0.58,
    brandY: 2.36,
    ringScale: 0.58,
    knot: [-1.68, 2.86, -1.7],
    knotScale: 0.2,
    ico: [1.66, 2.86, -1.0],
    icoRadius: 0.25,
    octa: [-1.7, 2.02, -2.0],
    octaRadius: 0.16,
    torus: [1.7, 2.02, -2.0],
    torusScale: 0.24,
    shards: [
      { pos: [-1.1, 2.1, -2.5], scale: 0.09, kind: 'octa', metal: true },
      { pos: [1.15, 2.12, -2.2], scale: 0.08, kind: 'tetra', metal: false },
    ],
    particles: 90,
  },
};

const CHROME = {
  color: '#f0f4fb',
  metalness: 0.9,
  roughness: 0.16,
  clearcoat: 1,
  clearcoatRoughness: 0.08,
  envMapIntensity: 2.05,
  // A small emissive lift keeps the silver readable when a mirror face points at a dark part of the studio.
  emissive: '#5f7bb0',
  emissiveIntensity: 0.16,
} as const;

const VIOLET_METAL = {
  color: '#7a68f7',
  metalness: 0.95,
  roughness: 0.16,
  clearcoat: 1,
  clearcoatRoughness: 0.08,
  envMapIntensity: 1.95,
} as const;

/** Slowly spins its children around the Y and X axes. */
function Spin({ children, speed = 0.25 }: { children: ReactNode; speed?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    const group = ref.current;
    if (!group) return;
    const d = Math.min(delta, 0.05);
    group.rotation.y += d * speed;
    group.rotation.x += d * speed * 0.35;
  });
  return <group ref={ref}>{children}</group>;
}

function ChromeKnot({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <Float speed={1.15} rotationIntensity={0.45} floatIntensity={0.55} floatingRange={[-0.18, 0.18]}>
      <group position={position} scale={scale}>
        <Spin speed={0.28}>
          <mesh>
            <torusKnotGeometry args={[0.66, 0.21, 160, 26, 2, 3]} />
            <meshPhysicalMaterial {...CHROME} />
          </mesh>
        </Spin>
      </group>
    </Float>
  );
}

function GlassIcosahedron({ position, radius }: { position: [number, number, number]; radius: number }) {
  return (
    <Float speed={1.3} rotationIntensity={0.55} floatIntensity={0.6} floatingRange={[-0.16, 0.16]}>
      <group position={position}>
        <Spin speed={-0.2}>
          <mesh>
            <icosahedronGeometry args={[radius, 0]} />
            <meshPhysicalMaterial
              color="#8ab8ff"
              transmission={1}
              thickness={radius * 1.5}
              roughness={0.05}
              metalness={0}
              ior={1.46}
              clearcoat={1}
              clearcoatRoughness={0.05}
              envMapIntensity={1.5}
              attenuationColor="#2f6bff"
              attenuationDistance={radius * 1.15}
              specularIntensity={1}
            />
          </mesh>
          <mesh scale={1.003}>
            <icosahedronGeometry args={[radius, 0]} />
            <meshBasicMaterial color="#cfe2ff" wireframe transparent opacity={0.16} />
          </mesh>
        </Spin>
      </group>
    </Float>
  );
}

function GlassOctahedron({ position, radius }: { position: [number, number, number]; radius: number }) {
  return (
    <Float speed={1.45} rotationIntensity={0.6} floatIntensity={0.65} floatingRange={[-0.15, 0.15]}>
      <group position={position}>
        <Spin speed={0.24}>
          <mesh>
            <octahedronGeometry args={[radius, 0]} />
            <meshPhysicalMaterial
              color="#b49bff"
              transmission={1}
              thickness={radius * 1.6}
              roughness={0.05}
              metalness={0}
              ior={1.46}
              clearcoat={1}
              clearcoatRoughness={0.05}
              envMapIntensity={1.5}
              attenuationColor="#7c3aed"
              attenuationDistance={radius * 1.1}
            />
          </mesh>
          <mesh scale={1.004}>
            <octahedronGeometry args={[radius, 0]} />
            <meshBasicMaterial color="#e4d9ff" wireframe transparent opacity={0.2} />
          </mesh>
        </Spin>
      </group>
    </Float>
  );
}

function VioletTorus({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <Float speed={1.35} rotationIntensity={0.5} floatIntensity={0.55} floatingRange={[-0.16, 0.16]}>
      <group position={position} scale={scale} rotation={[0.85, 0.35, 0.25]}>
        <Spin speed={-0.22}>
          <mesh>
            <torusGeometry args={[0.64, 0.16, 26, 96]} />
            <meshPhysicalMaterial {...VIOLET_METAL} />
          </mesh>
        </Spin>
      </group>
    </Float>
  );
}

function ShardMaterial({ metal }: { metal: boolean }) {
  if (metal) return <meshPhysicalMaterial {...CHROME} />;
  return <meshPhysicalMaterial {...VIOLET_METAL} color="#9d8cff" emissive="#3b1fa8" emissiveIntensity={0.35} />;
}

function Shard({
  pos,
  scale,
  kind,
  metal,
  index,
}: {
  pos: [number, number, number];
  scale: number;
  kind: 'tetra' | 'box' | 'octa';
  metal: boolean;
  index: number;
}) {
  return (
    <Float speed={1.1 + index * 0.17} rotationIntensity={0.85} floatIntensity={0.85} floatingRange={[-0.2, 0.2]}>
      <group position={pos} scale={scale}>
        <Spin speed={index % 2 === 0 ? 0.6 : -0.55}>
          {kind === 'tetra' ? (
            <mesh>
              <tetrahedronGeometry args={[0.62, 0]} />
              <ShardMaterial metal={metal} />
            </mesh>
          ) : null}
          {kind === 'box' ? (
            <mesh rotation={[0.4, 0.5, 0.2]}>
              <boxGeometry args={[0.56, 0.56, 0.56]} />
              <ShardMaterial metal={metal} />
            </mesh>
          ) : null}
          {kind === 'octa' ? (
            <mesh>
              <octahedronGeometry args={[0.55, 0]} />
              <ShardMaterial metal={metal} />
            </mesh>
          ) : null}
        </Spin>
      </group>
    </Float>
  );
}

/** The extruded silver AYRIK wordmark with an extruded crown above it. */
function BrandMark() {
  const font = useLoader(FontLoader, `${import.meta.env.BASE_URL}models/ayrik-typeface.json`);

  const { geometry, width, height } = useMemo(() => {
    const geo = new TextGeometry('AYRIK', {
      font,
      size: 1,
      depth: 0.24,
      curveSegments: 6,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 3,
    });
    geo.computeBoundingBox();
    const box = geo.boundingBox as THREE.Box3;
    const w = box.max.x - box.min.x;
    const h = box.max.y - box.min.y;
    geo.translate(-(box.max.x + box.min.x) / 2, -(box.max.y + box.min.y) / 2, -(box.max.z + box.min.z) / 2);
    geo.computeVertexNormals();
    return { geometry: geo, width: w, height: h };
  }, [font]);

  const crownGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.68, 0);
    shape.lineTo(0.68, 0);
    shape.lineTo(0.82, 0.36);
    shape.lineTo(0.4, 0.14);
    shape.lineTo(0.38, 0.58);
    shape.lineTo(0.13, 0.22);
    shape.lineTo(0, 0.82);
    shape.lineTo(-0.13, 0.22);
    shape.lineTo(-0.38, 0.58);
    shape.lineTo(-0.4, 0.14);
    shape.lineTo(-0.82, 0.36);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.11,
      bevelEnabled: true,
      bevelSize: 0.03,
      bevelThickness: 0.024,
      bevelSegments: 3,
      curveSegments: 4,
    });
    geo.translate(0, 0, -0.055);
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => crownGeometry.dispose(), [crownGeometry]);

  const crownScale = Math.min(0.92, Math.max(0.56, (width * 0.22) / 1.64));
  const crownY = height / 2 + 0.3 + 0.41 * crownScale;

  const gems: { p: [number, number, number]; r: number; color: string; emissive: string }[] = [
    { p: [-0.82, 0.345, 0.07], r: 0.07, color: '#9cc2ff', emissive: '#2563eb' },
    { p: [0, 0.805, 0.07], r: 0.085, color: '#d6e4ff', emissive: '#3b82f6' },
    { p: [0.82, 0.345, 0.07], r: 0.07, color: '#c4b5fd', emissive: '#7c3aed' },
  ];

  return (
    <Float speed={1.25} rotationIntensity={0.14} floatIntensity={0.28} floatingRange={[-0.06, 0.06]}>
      <group>
        <mesh geometry={geometry}>
          <meshPhysicalMaterial {...CHROME} roughness={0.15} envMapIntensity={2.1} />
        </mesh>

        <group position={[0, crownY, 0.02]} scale={crownScale}>
          <mesh geometry={crownGeometry}>
            <meshPhysicalMaterial {...CHROME} roughness={0.14} envMapIntensity={2.2} />
          </mesh>
          <mesh position={[0, -0.075, 0]}>
            <boxGeometry args={[1.64, 0.12, 0.19]} />
            <meshPhysicalMaterial {...CHROME} roughness={0.14} envMapIntensity={2.15} />
          </mesh>
          {gems.map((gem, index) => (
            <mesh key={index} position={gem.p}>
              <sphereGeometry args={[gem.r, 20, 20]} />
              <meshPhysicalMaterial
                color={gem.color}
                emissive={gem.emissive}
                emissiveIntensity={1.8}
                roughness={0.08}
                metalness={0.25}
                clearcoat={1}
              />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

function Halo({ scale, y }: { scale: number; y: number }) {
  return (
    <group>
      <mesh position={[0, y - 0.08, -1.75]}>
        <torusGeometry args={[2.95 * scale, 0.011, 8, 128]} />
        <meshStandardMaterial
          color="#7cb0ff"
          emissive="#2563eb"
          emissiveIntensity={2.4}
          metalness={0.55}
          roughness={0.25}
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh position={[0, y - 0.08, -1.95]} rotation={[0, 0, 0.7]}>
        <torusGeometry args={[3.34 * scale, 0.02, 8, 100, Math.PI * 0.5]} />
        <meshStandardMaterial
          color="#d4c5ff"
          emissive="#7c3aed"
          emissiveIntensity={2.5}
          metalness={0.5}
          roughness={0.2}
          transparent
          opacity={0.72}
        />
      </mesh>
      <mesh position={[0, y - 0.08, -2.05]} rotation={[0, 0, 3.9]}>
        <torusGeometry args={[3.34 * scale, 0.014, 8, 80, Math.PI * 0.22]} />
        <meshStandardMaterial
          color="#bfdbfe"
          emissive="#3b82f6"
          emissiveIntensity={2.2}
          metalness={0.5}
          roughness={0.2}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
}

function Particles({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    if (context) {
      const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(0.25, 'rgba(255,255,255,0.85)');
      gradient.addColorStop(0.55, 'rgba(255,255,255,0.25)');
      gradient.addColorStop(1, 'rgba(255,255,255,0)');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 64, 64);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#60a5fa'),
      new THREE.Color('#a78bfa'),
      new THREE.Color('#e0ecff'),
      new THREE.Color('#c4b5fd'),
    ];
    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = rand(-8.2, 8.2);
      positions[i * 3 + 1] = rand(-4.3, 4.8);
      positions[i * 3 + 2] = rand(-5.5, 0.2);
      const color = palette[Math.floor(Math.random() * palette.length)];
      const brightness = rand(0.55, 1);
      colors[i * 3] = color.r * brightness;
      colors[i * 3 + 1] = color.g * brightness;
      colors[i * 3 + 2] = color.b * brightness;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      texture.dispose();
    };
  }, [geometry, texture]);

  useFrame((_, delta) => {
    const group = points.current;
    if (!group) return;
    const d = Math.min(delta, 0.05);
    group.rotation.y += d * 0.018;
    group.rotation.z += d * 0.006;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        map={texture}
        size={0.085}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function SceneContent() {
  const { size, camera } = useThree();
  const variant: Variant = size.width < 768 ? 'mobile' : size.width < 1180 ? 'tablet' : 'desktop';
  const layout = LAYOUTS[variant];

  // On compact screens the logo scales with the viewport aspect so it never looks tiny or overflows.
  const isMobile = variant === 'mobile';
  const aspect = size.width / Math.max(1, size.height);
  const brandScale = isMobile ? Math.min(0.8, Math.max(0.52, 0.58 * (aspect / 0.461))) : layout.brandScale;
  const brandY = isMobile ? 3.33 - 1.68 * brandScale : layout.brandY;
  const ringScale = brandScale * 1.06;
  const mobileSpread = brandScale / 0.58;
  const mobileShiftY = brandY - 2.36;
  const shift = (point: [number, number, number]): [number, number, number] =>
    isMobile ? [point[0] * mobileSpread, point[1] + mobileShiftY, point[2]] : point;
  const knotPos = shift(layout.knot);
  const icoPos = shift(layout.ico);
  const octaPos = shift(layout.octa);
  const torusPos = shift(layout.torus);
  const shards = layout.shards.map((shard) => ({ ...shard, pos: shift(shard.pos) }));

  useLayoutEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(0, 0, layout.z);
    cam.fov = layout.fov;
    cam.updateProjectionMatrix();
  }, [camera, layout]);

  const world = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointer.current.y = -((event.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, delta) => {
    const group = world.current;
    if (!group) return;
    const d = Math.min(delta, 0.05);
    const k = 1 - Math.exp(-3 * d);
    // Clamp the scroll factor so the scene never drifts far away while the hero is off screen.
    const scroll = Math.min(1.4, window.scrollY / Math.max(1, window.innerHeight));
    group.rotation.y += (-pointer.current.x * 0.13 - group.rotation.y) * k;
    group.rotation.x += (pointer.current.y * 0.055 + scroll * 0.1 - group.rotation.x) * k;
    group.position.x += (pointer.current.x * 0.22 - group.position.x) * k;
    group.position.y += (scroll * 1.35 - pointer.current.y * 0.07 - group.position.y) * k;
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#dbe8ff" />
      <pointLight position={[-4.5, 2.5, 2.6]} intensity={28} color="#3b82f6" distance={14} decay={2} />
      <pointLight position={[4.5, 0.5, 2.2]} intensity={26} color="#8b5cf6" distance={14} decay={2} />
      <pointLight position={[0, 1.2, 3]} intensity={10} color="#dbeafe" distance={8} decay={2} />

      <Suspense fallback={null}>
        <Environment resolution={256} frames={1}>
          <group>
            {/* Studio softboxes placed all around the camera direction create bright chrome bands. */}
            <Lightformer form="rect" intensity={4.2} color="#ffffff" position={[0, 2.9, 7.5]} scale={[10, 2.7, 1]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={2.8} color="#cfe2ff" position={[0, -2.8, 7.5]} scale={[10, 2.2, 1]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={3.4} color="#60a5fa" position={[-5.6, 0, 6]} scale={[2.2, 6, 1]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={3.4} color="#a78bfa" position={[5.6, 0, 6]} scale={[2.2, 6, 1]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={5} color="#ffffff" position={[0, 4.5, 3]} scale={[9, 1.6, 1]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={6} color="#3b82f6" position={[-6.5, 1, 2]} scale={[2.6, 8, 1]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={6} color="#8b5cf6" position={[6.5, 0, 2]} scale={[2.6, 8, 1]} target={[0, 0, 0]} />
            <Lightformer form="ring" intensity={4} color="#93c5fd" position={[0, 2.5, -6]} scale={4.5} target={[0, 0, 0]} />
            <Lightformer form="circle" intensity={3.5} color="#ffffff" position={[2.5, 3.5, 4]} scale={1.2} target={[0, 0, 0]} />
          </group>
        </Environment>

        <group ref={world}>
          <Halo scale={ringScale} y={brandY} />

          <group position={[0, brandY, 0]} scale={brandScale}>
            <BrandMark />
          </group>

          <ChromeKnot position={knotPos} scale={layout.knotScale} />
          <GlassIcosahedron position={icoPos} radius={layout.icoRadius} />
          <GlassOctahedron position={octaPos} radius={layout.octaRadius} />
          <VioletTorus position={torusPos} scale={layout.torusScale} />

          {shards.map((shard, index) => (
            <Shard key={index} {...shard} index={index} />
          ))}

          <Particles key={variant} count={layout.particles} />
        </group>
      </Suspense>
    </>
  );
}

export default function HeroScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 38, position: [0, 0, 9.8], near: 0.1, far: 80 }}
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
        gl.setClearColor(0x000000, 0);
      }}
    >
      <SceneContent />
    </Canvas>
  );
}
