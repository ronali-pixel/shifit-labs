import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Sleek Organic Liquid Chromatic Shader (Futuristic Fluid Anomaly)
const MorphingLiquidShader = {
  uniforms: {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  },
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vViewPosition;
    varying vec2 vUv;
    varying float vDisplacement;
    uniform float uTime;
    uniform vec2 uMouse;

    // Fast 3D Simplex Noise
    vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
    vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

    float snoise(vec3 v){
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + 1.0 * C.xxx;
      vec3 x2 = x0 - i2 + 2.0 * C.xxx;
      vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
      i = mod(i, 289.0);
      vec4 p = permute(permute(permute(
                i.z + vec4(0.0, i1.z, i2.z, 1.0))
              + i.y + vec4(0.0, i1.y, i2.y, 1.0))
              + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0) * 2.0 + 1.0;
      vec4 s1 = floor(b1) * 2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
    }

    void main() {
      vUv = uv;
      
      // Smooth, elegant organic liquid morphing (low frequency, non-sphere fluid wave)
      float t = uTime * 0.65;
      vec3 pos = position;
      
      // Broad liquid undulation (fluid droplet shape, not wrinkled)
      float wave1 = snoise(pos * 0.85 + vec3(t * 0.4, -t * 0.3, t * 0.35)) * 0.16;
      float wave2 = sin(pos.y * 1.8 + t * 0.8) * cos(pos.x * 1.8 - t * 0.6) * 0.08;
      float morph = wave1 + wave2;
      
      pos += normal * morph;
      vDisplacement = morph;
      vPosition = pos;

      // Smooth analytical normal calculation in view space
      float delta = 0.02;
      vec3 tangent = normalize(cross(normal, vec3(0.0, 1.0, 0.0)));
      if (length(tangent) < 0.1) tangent = normalize(cross(normal, vec3(1.0, 0.0, 0.0)));
      vec3 bitangent = cross(normal, tangent);
      
      vec3 pT = position + tangent * delta;
      pT += normal * (snoise(pT * 0.85 + vec3(t * 0.4, -t * 0.3, t * 0.35)) * 0.16 + sin(pT.y * 1.8 + t * 0.8) * cos(pT.x * 1.8 - t * 0.6) * 0.08);
      
      vec3 pB = position + bitangent * delta;
      pB += normal * (snoise(pB * 0.85 + vec3(t * 0.4, -t * 0.3, t * 0.35)) * 0.16 + sin(pB.y * 1.8 + t * 0.8) * cos(pB.x * 1.8 - t * 0.6) * 0.08);
      
      vec3 calculatedNormal = normalize(cross(pT - pos, pB - pos));
      if (dot(calculatedNormal, normal) < 0.0) calculatedNormal = -calculatedNormal;
      vNormal = normalize(normalMatrix * calculatedNormal);

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vViewPosition;
    varying vec2 vUv;
    varying float vDisplacement;
    uniform float uTime;
    uniform vec2 uMouse;

    // Fast 3D Simplex Noise for Color Swirl
    vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
    vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

    float snoise(vec3 v){
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + 1.0 * C.xxx;
      vec3 x2 = x0 - i2 + 2.0 * C.xxx;
      vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
      i = mod(i, 289.0);
      vec4 p = permute(permute(permute(
                i.z + vec4(0.0, i1.z, i2.z, 1.0))
              + i.y + vec4(0.0, i1.y, i2.y, 1.0))
              + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0) * 2.0 + 1.0;
      vec4 s1 = floor(b1) * 2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
    }

    void main() {
      vec3 viewDir = normalize(vViewPosition);
      vec3 normal = normalize(vNormal);

      // Glass-like chromatic Fresnel rim (smooth and balanced, no whiteout)
      float NdotV = clamp(dot(viewDir, normal), 0.0, 1.0);
      float fresnel = pow(1.0 - NdotV, 2.2);

      // Swirling liquid marble coordinates (gentle slow wave)
      float t = uTime * 0.24;
      vec3 coord = normal * 1.6 + vec3(uMouse.x * 0.25, uMouse.y * 0.25, t * 0.18);
      float swirl = snoise(coord + vec3(vDisplacement * 1.2)) * 0.5 + 0.5;

      // Futuristic Radiant Iridescent Gradient Palette (Luminous, Vibrant, Not Dark)
      vec3 electricCyan    = vec3(0.0, 0.96, 1.0);
      vec3 electricBlue    = vec3(0.15, 0.45, 1.0);
      vec3 royalViolet     = vec3(0.68, 0.20, 1.0);
      vec3 neonMagenta     = vec3(1.0, 0.28, 0.82);
      vec3 iridescentPeach = vec3(1.0, 0.75, 0.48);
      vec3 radiantLilac    = vec3(0.82, 0.55, 1.0);

      // Liquid chromatic blending across surface contours (Vibrant & uniform on all sides)
      vec3 liquid = mix(electricBlue, royalViolet, smoothstep(0.15, 0.85, swirl));
      liquid = mix(liquid, electricCyan, smoothstep(0.28, 0.82, sin(vPosition.y * 2.6 + t * 0.9) * 0.5 + 0.5) * 0.95);
      liquid = mix(liquid, neonMagenta, smoothstep(0.38, 0.88, vDisplacement * 2.4 + 0.5) * 0.88);
      liquid = mix(liquid, iridescentPeach, smoothstep(0.62, 0.96, snoise(vPosition * 1.8 - vec3(t * 0.3)) * 0.5 + 0.5) * 0.55);
      liquid = mix(liquid, radiantLilac, smoothstep(0.45, 0.92, cos(vPosition.x * 2.2 + t * 0.7) * 0.5 + 0.5) * 0.45);

      // Luminous, vibrant self-illumination (Bright, no dark obsidian)
      float pulse = sin(uTime * 1.1) * 0.08 + 1.0;
      vec3 color = liquid * pulse;

      // Radiant Chromatic Dispersion Rim (Colorful iridescent rim, no blown-out white patch)
      vec3 rimColor = mix(electricCyan, neonMagenta, clamp((normal.y + 0.7) * 0.65, 0.0, 1.0));
      color += rimColor * fresnel * 0.95;

      // Studio specular highlight (sleek iridescent reflection, not a washed-out white sheet)
      vec3 light1 = normalize(vec3(1.2, 1.5, 1.8));
      vec3 half1 = normalize(light1 + viewDir);
      float spec1 = pow(max(dot(normal, half1), 0.0), 50.0);
      color += mix(electricCyan, vec3(1.0), 0.35) * spec1 * 0.45;

      // Secondary fill highlight
      vec3 light2 = normalize(vec3(-1.2, -0.8, 1.2));
      vec3 half2 = normalize(light2 + viewDir);
      float spec2 = pow(max(dot(normal, half2), 0.0), 35.0);
      color += neonMagenta * spec2 * 0.35;

      gl_FragColor = vec4(color, 0.98);
    }
  `,
};

// Outer Ethereal Atmosphere Aura
const AtmosphericHaloShader = {
  uniforms: {
    uTime: { value: 0 },
  },
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    uniform float uTime;
    void main() {
      vec3 viewDir = normalize(vViewPosition);
      vec3 normal = normalize(vNormal);
      float intensity = pow(clamp(0.55 - dot(normal, vec3(0, 0, 1.0)), 0.0, 1.0), 2.2);
      vec3 glowColor = mix(vec3(0.0, 0.94, 1.0), vec3(0.72, 0.24, 1.0), sin(uTime * 0.7) * 0.5 + 0.5);
      gl_FragColor = vec4(glowColor, intensity * 0.35);
    }
  `,
};

// The 3D Central Morphing Liquid Core (Scaled Down & Organic Fluid Shape: radius 1.04)
function OrganicLiquidCore({ mousePos }) {
  const meshRef = useRef();
  const materialRef = useRef();
  const haloRef = useRef();
  const haloMaterialRef = useRef();

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
      materialRef.current.uniforms.uMouse.value.set(mousePos.x, mousePos.y);
    }
    if (haloMaterialRef.current) {
      haloMaterialRef.current.uniforms.uTime.value += delta;
    }
    if (meshRef.current) {
      // Slow, majestic zero-gravity revolve & subtle 3D tilt
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.75) * 0.06;
      meshRef.current.rotation.y += delta * 0.042 + (mousePos.x * 0.2 - meshRef.current.rotation.y) * 0.03;
      meshRef.current.rotation.x += (-mousePos.y * 0.18 - meshRef.current.rotation.x) * 0.03;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.4) * 0.03;
    }
    if (haloRef.current && meshRef.current) {
      haloRef.current.position.y = meshRef.current.position.y;
    }
  });

  return (
    <group>
      {/* Outer Ethereal Atmosphere Aura */}
      <mesh ref={haloRef} scale={1.14}>
        <sphereGeometry args={[1.04, 48, 48]} />
        <shaderMaterial
          ref={haloMaterialRef}
          args={[AtmosphericHaloShader]}
          transparent
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Main Organic Morphing Liquid Core (Refined Scale: radius 1.04) */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[1.04, 96, 96]} />
        <shaderMaterial
          ref={materialRef}
          args={[MorphingLiquidShader]}
          transparent
          depthWrite
        />
      </mesh>
    </group>
  );
}

// Orbiting Cosmic Sparks (Star Dust, Glints & Twinkling Motes)
function SparksConstellation({ count = 550 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const radius = 1.35 + Math.pow(Math.random(), 1.4) * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      pos[i * 3]     = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const r = Math.random();
      if (r < 0.42) {
        col[i * 3] = 0.0; col[i * 3 + 1] = 0.96; col[i * 3 + 2] = 1.0; // Cyan spark
      } else if (r < 0.75) {
        col[i * 3] = 0.8; col[i * 3 + 1] = 0.35; col[i * 3 + 2] = 1.0; // Neon Violet spark
      } else if (r < 0.90) {
        col[i * 3] = 1.0; col[i * 3 + 1] = 0.86; col[i * 3 + 2] = 0.45; // Gold spark
      } else {
        col[i * 3] = 1.0; col[i * 3 + 1] = 1.0; col[i * 3 + 2] = 1.0; // Diamond White spark
      }
    }
    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.1;
      pointsRef.current.rotation.z += delta * 0.035;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.048}
        vertexColors
        transparent
        opacity={0.94}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Wider Ambient Drift Sparks
function WideFieldSparks({ count = 280 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 8.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4.0;

      const r = Math.random();
      if (r < 0.5) {
        col[i * 3] = 0.0; col[i * 3 + 1] = 0.92; col[i * 3 + 2] = 1.0;
      } else if (r < 0.8) {
        col[i * 3] = 0.72; col[i * 3 + 1] = 0.32; col[i * 3 + 2] = 1.0;
      } else {
        col[i * 3] = 1.0; col[i * 3 + 1] = 1.0; col[i * 3 + 2] = 1.0;
      }
    }
    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.03;
      pointsRef.current.rotation.x += delta * 0.015;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        vertexColors
        transparent
        opacity={0.78}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Surrounding 3D Floating Geometric Crystal Shards
function OrbitingShards({ count = 7 }) {
  const groupRef = useRef();

  const shards = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const dist = 1.5 + (i % 3) * 0.2;
      return {
        initialX: Math.cos(angle) * dist,
        initialY: (Math.sin(angle * 2) * 0.3) + ((i % 2 === 0 ? 0.16 : -0.16)),
        initialZ: Math.sin(angle) * dist,
        scale: 0.078 + (i % 4) * 0.022,
        rotSpeed: 0.5 + Math.random() * 0.8,
      };
    });
  }, [count]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.06;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {shards.map((s, idx) => (
        <mesh
          key={idx}
          position={[s.initialX, s.initialY, s.initialZ]}
          scale={s.scale}
          rotation={[idx, idx * 2, idx * 0.5]}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#a855f7"
            emissive="#3b82f6"
            emissiveIntensity={0.5}
            roughness={0.1}
            metalness={0.9}
            transmission={0.65}
            thickness={1.4}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Hero3DCanvas({ mousePos = { x: 0, y: 0 } }) {
  return (
    <div className="w-full h-full absolute inset-0 pointer-events-none select-none">
      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#00f0ff" />
        <directionalLight position={[-4, -4, 2]} intensity={1.4} color="#a855f7" />
        <pointLight position={[0, 0, 3.5]} intensity={2.2} color="#ffffff" distance={9} />

        <OrganicLiquidCore mousePos={mousePos} />
        <OrbitingShards count={7} />
        <SparksConstellation count={550} />
        <WideFieldSparks count={280} />
      </Canvas>
    </div>
  );
}
