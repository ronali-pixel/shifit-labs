import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * High-End 3D Innovation Laboratory WebGL Scene
 * Built with Three.js for SHIFIT LABS
 * 
 * Features:
 * - Volumetric overhead cylindrical beam with soft gradient illumination
 * - Polished metallic platform with concentric neon rings & SHIFIT engraved badge
 * - Crystal glass prism with vibrant glowing SHIFIT core emblem
 * - Smooth elliptical orbiting neon rings with traveling energy beads
 * - Floating particle starlight field
 * - Interactive modes: 'default', 'imagine', 'innovate', 'impact'
 * - Smooth mouse tilt & parallax camera
 * - Click interaction: 360-degree rotation spin & platform shockwave
 * - Offscreen auto-pause via IntersectionObserver
 */
export default function InnovationLab3DCanvas({
  activeMode = 'default',
  onCubeClick = null,
  onCubeHover = null,
  isHovered = false,
  className = ''
}) {
  const mountRef = useRef(null);
  const stateRef = useRef({
    activeMode: 'default',
    isHovered: false,
    mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
    isClickSpinning: false,
    clickSpinProgress: 0,
    shockwaveRadius: 0,
    shockwaveOpacity: 0,
    isVisible: true,
  });

  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    stateRef.current.activeMode = activeMode;
  }, [activeMode]);

  useEffect(() => {
    stateRef.current.isHovered = isHovered;
  }, [isHovered]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGLSupported(false);
        return;
      }
    } catch {
      setWebGLSupported(false);
      return;
    }

    let width = container.clientWidth || 500;
    let height = container.clientHeight || 520;

    // --- 1. SCENE & CAMERA ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020510, 0.09);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 6.4);

    // --- 2. RENDERER ---
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebGLSupported(false);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // --- 3. LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0x0e1b38, 2.2);
    scene.add(ambientLight);

    // Top Cyan Spot
    const topSpot = new THREE.SpotLight(0x00f0ff, 5.0, 14, Math.PI / 3.5, 0.5, 1.2);
    topSpot.position.set(0, 4.5, 0);
    topSpot.target.position.set(0, 0, 0);
    scene.add(topSpot);
    scene.add(topSpot.target);

    // Rear Violet Rim
    const rimPoint = new THREE.PointLight(0xa855f7, 4.0, 10);
    rimPoint.position.set(2.5, 1.8, -2.5);
    scene.add(rimPoint);

    // Front Sky Fill
    const frontFill = new THREE.PointLight(0x38bdf8, 2.5, 8);
    frontFill.position.set(-2, -0.2, 3);
    scene.add(frontFill);

    // Core pulsing light
    const coreLight = new THREE.PointLight(0x00f0ff, 4.2, 6);
    coreLight.position.set(0, 0, 0);
    scene.add(coreLight);

    // --- 4. CHAMBER ENVIRONMENT ---
    const chamberGroup = new THREE.Group();
    scene.add(chamberGroup);

    // 4.1 Overhead Glowing Chamber Rings
    const topRingGeo1 = new THREE.TorusGeometry(2.35, 0.05, 16, 64);
    const topRingMat1 = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 2.8,
      metalness: 0.9,
      roughness: 0.2
    });
    const topRing1 = new THREE.Mesh(topRingGeo1, topRingMat1);
    topRing1.position.set(0, 3.4, 0);
    topRing1.rotation.x = Math.PI / 2;
    chamberGroup.add(topRing1);

    const topRingGeo2 = new THREE.TorusGeometry(1.85, 0.065, 16, 64);
    const topRingMat2 = new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      emissive: 0xa855f7,
      emissiveIntensity: 2.4,
      metalness: 0.8,
      roughness: 0.3
    });
    const topRing2 = new THREE.Mesh(topRingGeo2, topRingMat2);
    topRing2.position.set(0, 3.55, 0);
    topRing2.rotation.x = Math.PI / 2;
    chamberGroup.add(topRing2);

    // Volumetric Light Cylinder
    const coneGeo = new THREE.CylinderGeometry(1.8, 2.5, 4.9, 48, 1, true);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0x00d2ff,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const lightCone = new THREE.Mesh(coneGeo, coneMat);
    lightCone.position.set(0, 1.25, 0);
    chamberGroup.add(lightCone);

    // 4.2 Stepped Base Platform
    const baseGroup = new THREE.Group();
    baseGroup.position.set(0, -1.8, 0);
    chamberGroup.add(baseGroup);

    // Main dark chrome cylinder base
    const baseCylGeo = new THREE.CylinderGeometry(2.45, 2.65, 0.45, 64);
    const baseCylMat = new THREE.MeshStandardMaterial({
      color: 0x060b1c,
      metalness: 0.95,
      roughness: 0.2,
      emissive: 0x01040f
    });
    const baseCyl = new THREE.Mesh(baseCylGeo, baseCylMat);
    baseGroup.add(baseCyl);

    // Upper platform disc
    const upperDiscGeo = new THREE.CylinderGeometry(2.15, 2.15, 0.12, 64);
    const upperDiscMat = new THREE.MeshStandardMaterial({
      color: 0x0b1638,
      metalness: 0.9,
      roughness: 0.25
    });
    const upperDisc = new THREE.Mesh(upperDiscGeo, upperDiscMat);
    upperDisc.position.y = 0.26;
    baseGroup.add(upperDisc);

    // Floor Glowing Concentric Rings
    const floorRingGeo1 = new THREE.TorusGeometry(2.4, 0.035, 16, 64);
    const floorRingMat1 = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x9333ea,
      emissiveIntensity: 3.0
    });
    const floorRing1 = new THREE.Mesh(floorRingGeo1, floorRingMat1);
    floorRing1.rotation.x = Math.PI / 2;
    floorRing1.position.y = 0.18;
    baseGroup.add(floorRing1);

    const floorRingGeo2 = new THREE.TorusGeometry(1.9, 0.04, 16, 64);
    const floorRingMat2 = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 3.5
    });
    const floorRing2 = new THREE.Mesh(floorRingGeo2, floorRingMat2);
    floorRing2.rotation.x = Math.PI / 2;
    floorRing2.position.y = 0.32;
    baseGroup.add(floorRing2);

    // Interactive Shockwave Ring
    const shockwaveGeo = new THREE.RingGeometry(0.1, 0.2, 64);
    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const shockwaveRing = new THREE.Mesh(shockwaveGeo, shockwaveMat);
    shockwaveRing.rotation.x = -Math.PI / 2;
    shockwaveRing.position.y = 0.33;
    baseGroup.add(shockwaveRing);

    // Ground reflective disc underneath
    const groundReflectGeo = new THREE.CircleGeometry(4.8, 64);
    const groundReflectMat = new THREE.MeshStandardMaterial({
      color: 0x020510,
      roughness: 0.12,
      metalness: 0.9
    });
    const groundReflect = new THREE.Mesh(groundReflectGeo, groundReflectMat);
    groundReflect.rotation.x = -Math.PI / 2;
    groundReflect.position.y = -0.25;
    baseGroup.add(groundReflect);

    // --- 5. CENTRAL 3D INTERACTIVE OBJECT (THE CRYSTAL CUBE & SHIFIT CORE) ---
    const centralGroup = new THREE.Group();
    centralGroup.position.set(0, 0.22, 0);
    scene.add(centralGroup);

    // 5.1 Crystal Prism Outer Cube
    const cubeGeo = new THREE.BoxGeometry(1.8, 1.8, 1.8);
    const cubeMat = new THREE.MeshPhysicalMaterial({
      color: 0x061c42,
      emissive: 0x002c59,
      emissiveIntensity: 0.9,
      metalness: 0.1,
      roughness: 0.05,
      transparent: true,
      opacity: 0.42,
      transmission: 0.88,
      ior: 1.5,
      thickness: 1.8,
      reflectivity: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    });
    const glassCube = new THREE.Mesh(cubeGeo, cubeMat);
    centralGroup.add(glassCube);

    // Clean Subtle Glowing Edges
    const edgesGeo = new THREE.EdgesGeometry(cubeGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x00f0ff,
      linewidth: 1.5,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    const cubeEdges = new THREE.LineSegments(edgesGeo, edgesMat);
    centralGroup.add(cubeEdges);

    // 5.2 Glowing SHIFIT Core (High Fidelity Texture Emblem + Radial Aura)
    const logoGroup = new THREE.Group();
    centralGroup.add(logoGroup);

    // Texture of authentic SHIFIT emblem
    const textureLoader = new THREE.TextureLoader();
    const logoTexture = textureLoader.load('/logo_icon.png');
    const logoPlaneGeo = new THREE.PlaneGeometry(1.05, 1.05);
    const logoPlaneMat = new THREE.MeshBasicMaterial({
      map: logoTexture,
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const logoPlaneFront = new THREE.Mesh(logoPlaneGeo, logoPlaneMat);
    logoGroup.add(logoPlaneFront);

    // Double-sided rotated cross plane for 3D visibility from any angle
    const logoPlaneCross = new THREE.Mesh(logoPlaneGeo, logoPlaneMat.clone());
    logoPlaneCross.rotation.y = Math.PI / 2;
    logoGroup.add(logoPlaneCross);

    // Central pulsing radiant aura
    const coreSphereGeo = new THREE.SphereGeometry(0.25, 24, 24);
    const coreSphereMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });
    const coreSphere = new THREE.Mesh(coreSphereGeo, coreSphereMat);
    logoGroup.add(coreSphere);

    // 5.3 Two Luminous Orbiting Energy Rings with Beads
    const orbitGroup = new THREE.Group();
    centralGroup.add(orbitGroup);

    // Ring 1 (Electric Cyan, tilted ~40 deg)
    const orbitRingGeo1 = new THREE.TorusGeometry(1.5, 0.025, 16, 64);
    const orbitRingMat1 = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 3.0,
      transparent: true,
      opacity: 0.85
    });
    const orbitRing1 = new THREE.Mesh(orbitRingGeo1, orbitRingMat1);
    orbitRing1.rotation.x = Math.PI / 4;
    orbitRing1.rotation.y = Math.PI / 6;
    orbitGroup.add(orbitRing1);

    const beadGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const beadMat1 = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const bead1 = new THREE.Mesh(beadGeo, beadMat1);
    orbitGroup.add(bead1);

    // Ring 2 (Electric Violet, tilted ~ -35 deg)
    const orbitRingGeo2 = new THREE.TorusGeometry(1.68, 0.025, 16, 64);
    const orbitRingMat2 = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0xa855f7,
      emissiveIntensity: 3.0,
      transparent: true,
      opacity: 0.85
    });
    const orbitRing2 = new THREE.Mesh(orbitRingGeo2, orbitRingMat2);
    orbitRing2.rotation.x = -Math.PI / 4.5;
    orbitRing2.rotation.y = -Math.PI / 5;
    orbitGroup.add(orbitRing2);

    const beadMat2 = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const bead2 = new THREE.Mesh(beadGeo, beadMat2);
    orbitGroup.add(bead2);

    // 5.4 Mode Visuals (Imagine, Innovate, Impact)
    // Imagine: Holographic Wireframe Sphere
    const imagineGeo = new THREE.IcosahedronGeometry(0.95, 2);
    const imagineWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0
    });
    const imagineWire = new THREE.Mesh(imagineGeo, imagineWireMat);
    centralGroup.add(imagineWire);

    // Innovate: 3 Layered Interface Planes
    const innovateGroup = new THREE.Group();
    const planeGeo = new THREE.PlaneGeometry(1.15, 0.85);
    const planeWireMat = new THREE.MeshBasicMaterial({
      color: 0xc084fc,
      wireframe: true,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    const plane1 = new THREE.Mesh(planeGeo, planeWireMat.clone());
    const plane2 = new THREE.Mesh(planeGeo, planeWireMat.clone());
    const plane3 = new THREE.Mesh(planeGeo, planeWireMat.clone());
    plane1.position.z = 0.45;
    plane2.position.z = 0;
    plane3.position.z = -0.45;
    innovateGroup.add(plane1);
    innovateGroup.add(plane2);
    innovateGroup.add(plane3);
    centralGroup.add(innovateGroup);

    // Impact: Vertical Upward Energy Beam
    const impactBeamGeo = new THREE.CylinderGeometry(0.1, 0.45, 6, 24, 1, true);
    const impactBeamMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const impactBeam = new THREE.Mesh(impactBeamGeo, impactBeamMat);
    impactBeam.position.y = 1.8;
    centralGroup.add(impactBeam);

    // --- 6. FLOATING DIGITAL PARTICLES FIELD ---
    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    const colorArray = new Float32Array(particleCount * 3);

    const cyanColor = new THREE.Color(0x00f0ff);
    const purpleColor = new THREE.Color(0xa855f7);
    const whiteColor = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
      const r = 0.8 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const y = -1.6 + Math.random() * 4.6;

      posArray[i * 3] = r * Math.cos(theta);
      posArray[i * 3 + 1] = y;
      posArray[i * 3 + 2] = r * Math.sin(theta);

      const rand = Math.random();
      const col = rand < 0.45 ? cyanColor : rand < 0.8 ? purpleColor : whiteColor;
      colorArray[i * 3] = col.r;
      colorArray[i * 3 + 1] = col.g;
      colorArray[i * 3 + 2] = col.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // --- 7. MOUSE & POINTER TRACKING ---
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      stateRef.current.mouse.targetX = x * 0.45;
      stateRef.current.mouse.targetY = y * 0.35;
    };

    const handlePointerLeave = () => {
      stateRef.current.mouse.targetX = 0;
      stateRef.current.mouse.targetY = 0;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    // --- 8. CLICK INTERACTION ---
    const handleClick = () => {
      stateRef.current.isClickSpinning = true;
      stateRef.current.clickSpinProgress = 0;
      stateRef.current.shockwaveRadius = 0.2;
      stateRef.current.shockwaveOpacity = 0.9;
      if (onCubeClick) onCubeClick();
    };

    container.addEventListener('click', handleClick);

    // --- 9. RESIZE & OBSERVER ---
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 500;
      height = container.clientHeight || 520;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    const observer = new IntersectionObserver(([entry]) => {
      stateRef.current.isVisible = entry.isIntersecting;
    }, { threshold: 0.05 });
    observer.observe(container);

    // --- 10. ANIMATION LOOP ---
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!stateRef.current.isVisible) return;

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      const { targetX, targetY } = stateRef.current.mouse;
      stateRef.current.mouse.x += (targetX - stateRef.current.mouse.x) * 0.06;
      stateRef.current.mouse.y += (targetY - stateRef.current.mouse.y) * 0.06;

      // Parallax camera
      camera.position.x = stateRef.current.mouse.x * 0.6;
      camera.position.y = 0.5 + stateRef.current.mouse.y * 0.4;
      camera.lookAt(0, 0.22, 0);

      // Levitation
      const speedMultiplier = stateRef.current.isHovered ? 1.7 : 1.0;
      centralGroup.position.y = 0.22 + Math.sin(time * 1.5) * 0.09;
      
      centralGroup.rotation.y += delta * 0.35 * speedMultiplier;
      centralGroup.rotation.x = Math.sin(time * 0.8) * 0.04 + stateRef.current.mouse.y * 0.2;
      centralGroup.rotation.z = Math.cos(time * 0.8) * 0.03 - stateRef.current.mouse.x * 0.15;

      // Spin on click
      if (stateRef.current.isClickSpinning) {
        stateRef.current.clickSpinProgress += delta * 3.2;
        centralGroup.rotation.y += Math.sin(stateRef.current.clickSpinProgress * Math.PI) * 0.3;
        if (stateRef.current.clickSpinProgress >= Math.PI) {
          stateRef.current.isClickSpinning = false;
        }
      }

      // Shockwave
      if (stateRef.current.shockwaveOpacity > 0.01) {
        stateRef.current.shockwaveRadius += delta * 3.6;
        stateRef.current.shockwaveOpacity = Math.max(0, stateRef.current.shockwaveOpacity - delta * 1.4);
        shockwaveRing.scale.set(stateRef.current.shockwaveRadius, stateRef.current.shockwaveRadius, 1);
        shockwaveMat.opacity = stateRef.current.shockwaveOpacity;
      }

      // Orbiting Rings
      orbitRing1.rotation.z += delta * 0.9 * speedMultiplier;
      orbitRing2.rotation.z -= delta * 0.7 * speedMultiplier;

      const bead1Angle = time * 1.4 * speedMultiplier;
      bead1.position.set(
        Math.cos(bead1Angle) * 1.5,
        Math.sin(bead1Angle) * 1.5 * Math.sin(Math.PI / 4),
        Math.sin(bead1Angle) * 1.5 * Math.cos(Math.PI / 4)
      );

      const bead2Angle = -time * 1.1 * speedMultiplier;
      bead2.position.set(
        Math.cos(bead2Angle) * 1.68,
        -Math.sin(bead2Angle) * 1.68 * Math.sin(Math.PI / 4.5),
        Math.sin(bead2Angle) * 1.68 * Math.cos(Math.PI / 4.5)
      );

      // Core pulse
      const corePulse = 1.0 + Math.sin(time * 3.0) * 0.15;
      coreSphere.scale.set(corePulse, corePulse, corePulse);
      coreLight.intensity = (stateRef.current.isHovered ? 5.0 : 4.0) + Math.sin(time * 4) * 0.8;

      // Particle drift
      const positions = particleGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += delta * 0.18;
        if (positions[i * 3 + 1] > 3.2) {
          positions[i * 3 + 1] = -1.6;
        }
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Mode morphs
      const currentMode = stateRef.current.activeMode;

      const targetImagineOp = currentMode === 'imagine' ? 0.85 : 0;
      imagineWireMat.opacity += (targetImagineOp - imagineWireMat.opacity) * 0.1;
      imagineWire.rotation.y += delta * 0.8;

      const targetInnovateOp = currentMode === 'innovate' ? 0.75 : 0;
      plane1.material.opacity += (targetInnovateOp - plane1.material.opacity) * 0.1;
      plane2.material.opacity += (targetInnovateOp - plane2.material.opacity) * 0.1;
      plane3.material.opacity += (targetInnovateOp - plane3.material.opacity) * 0.1;
      innovateGroup.rotation.y -= delta * 0.6;
      if (currentMode === 'innovate') {
        plane1.position.z = 0.45 + Math.sin(time * 2) * 0.1;
        plane3.position.z = -0.45 - Math.sin(time * 2) * 0.1;
      }

      const targetImpactOp = currentMode === 'impact' ? 0.85 : 0;
      impactBeamMat.opacity += (targetImpactOp - impactBeamMat.opacity) * 0.1;
      impactBeam.rotation.y += delta * 1.5;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('click', handleClick);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach(m => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      className={`relative w-full h-full select-none cursor-pointer ${className}`}
      onMouseEnter={() => { if (onCubeHover) onCubeHover(true); }}
      onMouseLeave={() => { if (onCubeHover) onCubeHover(false); }}
    >
      <div ref={mountRef} className="w-full h-full" />

      {!webGLSupported && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-dark-950/90 text-center p-6">
          <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 border border-cyan-400/40 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(0,240,255,0.3)] animate-pulse">
            <img src="/logo_icon.png" alt="SHIFIT LABS" className="w-16 h-16 object-contain filter drop-shadow-[0_0_15px_#00f0ff]" />
          </div>
          <p className="text-sm font-square text-cyan-300">SHIFIT LABS 3D Core</p>
        </div>
      )}

      {/* Interactive Tooltip on Hover */}
      <div 
        className={`absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'
        }`}
      >
        <div className="px-3 py-1 rounded-full bg-dark-900/90 border border-cyan-400/50 backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.4)] flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-[10px] font-square font-semibold text-cyan-300 tracking-wider uppercase">
            Innovation Starts Here
          </span>
        </div>
      </div>
    </div>
  );
}
