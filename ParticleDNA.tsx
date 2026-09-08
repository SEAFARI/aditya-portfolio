'use client';

import React, { useMemo, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ============================================================================
// 1. GLSL Shaders for Diverse 3D Particles (Starfield <-> DNA Helix)
// ============================================================================

const particleVertexShader = `
  uniform float uTime;
  uniform float uMorph;
  uniform float uAstraProgress;
  uniform float uPixelRatio;

  attribute vec3 aStarPosition;
  attribute vec3 aDnaPosition;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aRandom;
  attribute float aSpeed;

  varying vec3 vColor;
  varying float vSize;
  varying float vRandom;
  varying float vDistance;
  varying float vMorph;

  // Cubic easing curve for smooth snapping
  float easeInOutCubic(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }

  void main() {
    vColor = aColor;
    vSize = aSize;
    vRandom = aRandom;
    vMorph = uMorph;

    float tProgress = easeInOutCubic(uMorph);

    // ------------------------------------------------------------------------
    // Astra Swirl Effect: Tangential vortex spiraling during initial page-load
    // ------------------------------------------------------------------------
    float swirlAngle = (1.0 - tProgress) * 4.0 * 3.14159265 * (0.35 + aRandom * 0.65);
    float cosA = cos(swirlAngle);
    float sinA = sin(swirlAngle);

    // Rotate star position around Y axis for swirling vortex
    vec3 swirledStar = aStarPosition;
    swirledStar.xz = mat2(cosA, -sinA, sinA, cosA) * swirledStar.xz;

    // Linear interpolation between swirled Starfield (State A) and DNA (State B)
    vec3 mixedPos = mix(swirledStar, aDnaPosition, tProgress);

    // Continuous subtle DNA rotation on Y-axis when in helix form
    float helixRotation = uTime * 0.35;
    float cosH = cos(helixRotation * tProgress);
    float sinH = sin(helixRotation * tProgress);
    mixedPos.xz = mat2(cosH, -sinH, sinH, cosH) * mixedPos.xz;

    // Organic breathing wave along Y axis
    float wave = sin(uTime * 1.5 + mixedPos.y * 0.6) * 0.08 * tProgress;
    mixedPos.x += wave;
    mixedPos.z += wave * 0.5;

    // Ambient floating for starfield mode
    float floatOffset = sin(uTime * 0.8 + aRandom * 6.28) * 0.18 * (1.0 - tProgress);
    mixedPos.y += floatOffset;

    vec4 modelPosition = modelMatrix * vec4(mixedPos, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;

    gl_Position = projectedPosition;

    // Distance attenuation with dynamic size attribute
    vDistance = -viewPosition.z;
    float baseSize = aSize * (15.0 + 9.0 * tProgress);
    gl_PointSize = (baseSize / max(vDistance, 1.0)) * uPixelRatio;
    
    // Clamp to prevent particle clipping/distortion
    gl_PointSize = clamp(gl_PointSize, 1.5, 48.0);
  }
`;

const particleFragmentShader = `
  uniform float uTime;

  varying vec3 vColor;
  varying float vSize;
  varying float vRandom;
  varying float vDistance;
  varying float vMorph;

  void main() {
    // Distance from center of point coord [-0.5, 0.5]
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);

    if (dist > 0.5) {
      discard;
    }

    // ------------------------------------------------------------------------
    // Multi-layered Soft Radial Glow Profile:
    // 1. Hot white/color center core
    // 2. Medium bloom halo
    // 3. Ambient soft falloff edge
    // ------------------------------------------------------------------------
    float core = smoothstep(0.12, 0.0, dist);
    float halo = smoothstep(0.32, 0.0, dist);
    float ambient = smoothstep(0.5, 0.0, dist);

    float alpha = ambient * 0.45 + halo * 0.40 + core * 0.45;

    // Organic twinkling based on unique particle attributes
    float twinkle = 0.82 + 0.18 * sin(uTime * (2.0 + vRandom * 3.5) + vRandom * 12.56);
    alpha *= twinkle;

    // Center core blends to bright white for intense luminous energy,
    // while the outer halo displays the particle's gradient color.
    vec3 finalColor = mix(vColor, vec3(1.0), core * 0.85);

    // Boost brightness slightly for larger particles
    finalColor *= (0.95 + min(vSize * 0.22, 0.65));

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

// ============================================================================
// 2. GLSL Shaders for Scroll-Triggered Nebula Galaxy Background
// ============================================================================

const nebulaVertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const nebulaFragmentShader = `
  uniform float uTime;
  uniform float uNebulaOpacity;
  varying vec2 vUv;

  // --------------------------------------------------------------------------
  // 2D Simplex / Perlin Noise Functions for Procedural Galaxy Dust
  // --------------------------------------------------------------------------
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  // Fractal Brownian Motion (FBM)
  float fbm(vec2 p) {
    float total = 0.0;
    float amp = 0.5;
    float freq = 1.0;
    for (int i = 0; i < 4; i++) {
      total += snoise(p * freq) * amp;
      freq *= 2.08;
      amp *= 0.48;
    }
    return total;
  }

  void main() {
    if (uNebulaOpacity <= 0.001) {
      discard;
    }

    // Centered coordinates with aspect ratio compensation
    vec2 uv = (vUv - 0.5) * 2.0;
    uv.x *= 1.35;

    // Slow organic cloud drift
    vec2 drift1 = vec2(uTime * 0.015, uTime * 0.008);
    vec2 drift2 = vec2(-uTime * 0.011, uTime * 0.016);

    // Domain warping for celestial smoke and Milky Way dust lanes
    float n1 = fbm(uv * 1.1 + drift1);
    float n2 = fbm(uv * 1.6 + vec2(n1 * 0.6) + drift2);
    float density = fbm(uv * 2.0 + vec2(n2 * 0.75));

    // Deep space palette:
    // Cosmic midnight void, deep royal navy, rich ethereal purple, and cyan highlights
    vec3 colorDeepVoid = vec3(0.01, 0.02, 0.08);
    vec3 colorNavy     = vec3(0.05, 0.12, 0.28);
    vec3 colorPurple   = vec3(0.20, 0.07, 0.32);
    vec3 colorCyan     = vec3(0.06, 0.22, 0.30);

    // Layer colors across density gradients
    vec3 nebulaColor = mix(colorDeepVoid, colorNavy, smoothstep(-0.35, 0.35, density));
    nebulaColor = mix(nebulaColor, colorPurple, smoothstep(0.08, 0.62, n2));
    nebulaColor = mix(nebulaColor, colorCyan, smoothstep(0.28, 0.68, n1) * 0.45);

    // Vignette falloff towards canvas perimeter
    float vignette = 1.0 - smoothstep(0.45, 1.45, length(uv));
    float alpha = clamp(smoothstep(-0.25, 0.65, density) * vignette * uNebulaOpacity, 0.0, 1.0);

    gl_FragColor = vec4(nebulaColor, alpha);
  }
`;

// ============================================================================
// 3. Nebula Background Component
// ============================================================================

interface NebulaBackgroundProps {
  scrollProgress: number;
}

const NebulaBackground: React.FC<NebulaBackgroundProps> = ({ scrollProgress }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uNebulaOpacity: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (!materialRef.current) return;

    // Update time for subtle cloud drift
    materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();

    // Opacity strictly tied to scroll progress:
    // Totally invisible (0 opacity) at top of page when DNA is structured;
    // fades in smoothly as user scrolls past hero section into downstream portfolio.
    // Starts fading in after scrollProgress > 0.06, reaches full presence around 0.60.
    const targetOpacity = THREE.MathUtils.smoothstep(scrollProgress, 0.06, 0.65) * 0.75;
    materialRef.current.uniforms.uNebulaOpacity.value = targetOpacity;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -12]}>
      {/* Large plane to fill camera view behind the particles */}
      <planeGeometry args={[65, 48, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={nebulaVertexShader}
        fragmentShader={nebulaFragmentShader}
        uniforms={uniforms}
        transparent={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};

// ============================================================================
// 4. Diverse Particle Geometry & Parametric DNA Math
// ============================================================================

interface ParticleMeshProps {
  scrollProgress: number;
}

const ParticleMesh: React.FC<ParticleMeshProps> = ({ scrollProgress }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // 3,600 particles for dense fidelity & 60+ FPS
  const PARTICLE_COUNT = 3600;

  const { starPositions, dnaPositions, colors, sizes, randoms, speeds } = useMemo(() => {
    const star = new Float32Array(PARTICLE_COUNT * 3);
    const dna = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    const sz = new Float32Array(PARTICLE_COUNT);
    const rnd = new Float32Array(PARTICLE_COUNT);
    const spd = new Float32Array(PARTICLE_COUNT);

    // Subtle gradient color palette:
    // 1. Stark white
    // 2. Glowing cyan
    // 3. Deep bioluminescent blue
    // 4. Subtle warm purple / magenta
    const COLOR_PALETTE = [
      new THREE.Color('#ffffff'), // Stark white (~45%)
      new THREE.Color('#5eead4'), // Glowing cyan (~25%)
      new THREE.Color('#38bdf8'), // Sky / deep bio blue (~15%)
      new THREE.Color('#c084fc'), // Subtle warm purple (~15%)
    ];

    // Helper to sample a color with organic weighting
    const samplePaletteColor = (seed: number, strandBias?: 'cyan' | 'purple' | 'rung') => {
      if (strandBias === 'cyan') {
        // Subtle bias towards cyan and white on Strand 1
        return seed < 0.45 ? COLOR_PALETTE[0] : seed < 0.85 ? COLOR_PALETTE[1] : COLOR_PALETTE[2];
      }
      if (strandBias === 'purple') {
        // Subtle bias towards warm purple and white on Strand 2
        return seed < 0.45 ? COLOR_PALETTE[0] : seed < 0.85 ? COLOR_PALETTE[3] : COLOR_PALETTE[2];
      }
      if (strandBias === 'rung') {
        // Base pairs: glowing mix of cyan, blue, and white
        return seed < 0.40 ? COLOR_PALETTE[0] : seed < 0.75 ? COLOR_PALETTE[1] : COLOR_PALETTE[2];
      }
      // General starfield distribution
      if (seed < 0.48) return COLOR_PALETTE[0]; // Stark white
      if (seed < 0.72) return COLOR_PALETTE[1]; // Glowing cyan
      if (seed < 0.86) return COLOR_PALETTE[2]; // Deep blue
      return COLOR_PALETTE[3];                  // Subtle warm purple
    };

    // Helper for size variation:
    // Many small/distant specks, medium stars, and radiant anchor nodes
    const sampleParticleSize = (seed: number) => {
      if (seed < 0.70) {
        // 70% small/distant specks (0.4 to 0.95)
        return 0.4 + seed * 0.78;
      } else if (seed < 0.92) {
        // 22% medium stars (1.2 to 2.2)
        return 1.2 + (seed - 0.70) * 4.5;
      } else {
        // 8% radiant anchor nodes / bioluminescent nucleobases (2.6 to 4.2)
        return 2.6 + (seed - 0.92) * 20.0;
      }
    };

    // ------------------------------------------------------------------------
    // State A: Deep Space Starfield (Sarazond Aesthetic)
    // ------------------------------------------------------------------------
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const radius = Math.pow(Math.random(), 0.65) * 22.0 + 2.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      star[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      star[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.8;
      star[i * 3 + 2] = radius * Math.cos(phi) * 0.9;

      rnd[i] = Math.random();
      spd[i] = 0.6 + Math.random() * 0.8;
      sz[i] = sampleParticleSize(rnd[i]);
    }

    // ------------------------------------------------------------------------
    // State B: Structured Double-Helix DNA Math
    // Parametric Equations:
    // - Strand 1: x = R*cos(θ), z = R*sin(θ), y = h
    // - Strand 2: x = R*cos(θ + π), z = R*sin(θ + π), y = h
    // - Base Pair Rungs: connecting strand 1 & strand 2
    // ------------------------------------------------------------------------
    const HELIX_HEIGHT = 14.0;
    const HELIX_RADIUS = 2.4;
    const TOTAL_TURNS = 3.2;

    const STRAND_PARTICLES = Math.floor(PARTICLE_COUNT * 0.35); // 1260 particles per strand
    const BASEPAIR_PARTICLES = PARTICLE_COUNT - STRAND_PARTICLES * 2; // 1080 particles for rungs

    // 1. Helical Strand 1
    for (let i = 0; i < STRAND_PARTICLES; i++) {
      const t = i / STRAND_PARTICLES;
      const y = (t - 0.5) * HELIX_HEIGHT;
      const angle = 2.0 * Math.PI * TOTAL_TURNS * t;

      const jitterX = (Math.random() - 0.5) * 0.16;
      const jitterY = (Math.random() - 0.5) * 0.12;
      const jitterZ = (Math.random() - 0.5) * 0.16;

      dna[i * 3] = HELIX_RADIUS * Math.cos(angle) + jitterX;
      dna[i * 3 + 1] = y + jitterY;
      dna[i * 3 + 2] = HELIX_RADIUS * Math.sin(angle) + jitterZ;

      // Color assignment with subtle cyan/white bias
      const c = samplePaletteColor(rnd[i], 'cyan');
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    // 2. Helical Strand 2 (Phase shifted by PI radians)
    for (let i = 0; i < STRAND_PARTICLES; i++) {
      const idx = STRAND_PARTICLES + i;
      const t = i / STRAND_PARTICLES;
      const y = (t - 0.5) * HELIX_HEIGHT;
      const angle = 2.0 * Math.PI * TOTAL_TURNS * t + Math.PI;

      const jitterX = (Math.random() - 0.5) * 0.16;
      const jitterY = (Math.random() - 0.5) * 0.12;
      const jitterZ = (Math.random() - 0.5) * 0.16;

      dna[idx * 3] = HELIX_RADIUS * Math.cos(angle) + jitterX;
      dna[idx * 3 + 1] = y + jitterY;
      dna[idx * 3 + 2] = HELIX_RADIUS * Math.sin(angle) + jitterZ;

      // Color assignment with subtle purple/white bias
      const c = samplePaletteColor(rnd[idx], 'purple');
      col[idx * 3] = c.r;
      col[idx * 3 + 1] = c.g;
      col[idx * 3 + 2] = c.b;
    }

    // 3. Connecting Base-Pair Rungs (Hydrogen bonds)
    const NUM_RUNGS = 34; // ~10.5 base-pairs/turn
    const baseOffset = STRAND_PARTICLES * 2;

    for (let i = 0; i < BASEPAIR_PARTICLES; i++) {
      const idx = baseOffset + i;
      const rungIndex = Math.floor(Math.random() * NUM_RUNGS);
      const t = rungIndex / (NUM_RUNGS - 1);
      const yRung = (t - 0.5) * HELIX_HEIGHT;
      const angle = 2.0 * Math.PI * TOTAL_TURNS * t;

      // Coordinate along the rung diameter: s in [-0.85, 0.85]
      const s = (Math.random() * 2.0 - 1.0) * 0.85;

      const jitterX = (Math.random() - 0.5) * 0.18;
      const jitterY = (Math.random() - 0.5) * 0.15;
      const jitterZ = (Math.random() - 0.5) * 0.18;

      dna[idx * 3] = s * HELIX_RADIUS * Math.cos(angle) + jitterX;
      dna[idx * 3 + 1] = yRung + jitterY;
      dna[idx * 3 + 2] = s * HELIX_RADIUS * Math.sin(angle) + jitterZ;

      // Color assignment for base-pair hydrogen bonds
      const c = samplePaletteColor(rnd[idx], 'rung');
      col[idx * 3] = c.r;
      col[idx * 3 + 1] = c.g;
      col[idx * 3 + 2] = c.b;
    }

    return {
      starPositions: star,
      dnaPositions: dna,
      colors: col,
      sizes: sz,
      randoms: rnd,
      speeds: spd,
    };
  }, [PARTICLE_COUNT]);

  // Shader uniforms
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uAstraProgress: { value: 0 },
      uPixelRatio: { value: typeof window !== 'undefined' ? window.devicePixelRatio : 1 },
    }),
    []
  );

  // --------------------------------------------------------------------------
  // Animation Frame Loop
  // --------------------------------------------------------------------------
  useFrame((state) => {
    if (!materialRef.current) return;

    // 1. Update elapsed time
    materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();

    // 2. Astra Effect: 3-second rapid swirl and formation on initial load
    const elapsedTime = state.clock.getElapsedTime();
    const astraDuration = 3.0;
    const astraProgress = Math.min(elapsedTime / astraDuration, 1.0);
    materialRef.current.uniforms.uAstraProgress.value = astraProgress;

    // 3. Scroll-driven unravelling: as user scrolls down past hero, DNA decomposes back to starfield
    const scrollBreakupFactor = Math.max(0, 1.0 - scrollProgress * 1.5);
    const finalMorph = astraProgress * scrollBreakupFactor;
    materialRef.current.uniforms.uMorph.value = finalMorph;

    // Subtle interactive camera parallax
    const targetCamX = state.pointer.x * 1.2;
    const targetCamY = state.pointer.y * 1.0;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.04);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[starPositions, 3]}
        />
        <bufferAttribute
          attach="attributes-aStarPosition"
          args={[starPositions, 3]}
        />
        <bufferAttribute
          attach="attributes-aDnaPosition"
          args={[dnaPositions, 3]}
        />
        <bufferAttribute
          attach="attributes-aColor"
          args={[colors, 3]}
        />
        <bufferAttribute
          attach="attributes-aSize"
          args={[sizes, 1]}
        />
        <bufferAttribute
          attach="attributes-aRandom"
          args={[randoms, 1]}
        />
        <bufferAttribute
          attach="attributes-aSpeed"
          args={[speeds, 1]}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={particleVertexShader}
        fragmentShader={particleFragmentShader}
        uniforms={uniforms}
        transparent={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// ============================================================================
// 5. ParticleDNA Centerpiece Canvas Component
// ============================================================================

export interface ParticleDNAProps {
  className?: string;
}

export const ParticleDNA: React.FC<ParticleDNAProps> = ({ className = '' }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const heroHeight = window.innerHeight;
      // Scroll progress from 0 (at hero top) to 1.0 (scrolled past hero)
      const progress = Math.min(scrollY / heroHeight, 1.0);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-black ${className}`}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 16], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
      >
        {/* Background Procedural Nebula Cloud (Scroll-Triggered) */}
        <NebulaBackground scrollProgress={scrollProgress} />

        {/* Foreground 3D Diverse Particle System (Starfield <-> DNA Helix) */}
        <ParticleMesh scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
};

export default ParticleDNA;
