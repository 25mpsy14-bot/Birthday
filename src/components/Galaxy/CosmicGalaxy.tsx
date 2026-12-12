import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { birthdayConfig, GalaxyWish } from '../../data/birthdayConfig';
import { soundEngine } from '../../utils/audioSystem';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Compass, Key, Play, Film, ChevronLeft, ChevronRight, CheckCircle2, Image as ImageIcon } from 'lucide-react';

interface CosmicGalaxyProps {
  onDiscoverEgg?: () => void;
  interactive?: boolean;
}

export const CosmicGalaxy: React.FC<CosmicGalaxyProps> = ({ onDiscoverEgg, interactive = true }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [selectedWish, setSelectedWish] = useState<GalaxyWish | null>(null);
  const [discoveredStars, setDiscoveredStars] = useState<number[]>([]);
  const [, setEasterEggFound] = useState(false);
  const [showEggModal, setShowEggModal] = useState(false);
  const [hoveredStarName, setHoveredStarName] = useState<string | null>(null);

  // Keep a ref to openWishModal so Three.js event listeners always have the latest function
  const openWishModalRef = useRef<(wish: GalaxyWish) => void>(() => {});

  const openWishModal = (wish: GalaxyWish) => {
    setSelectedWish(wish);
    setDiscoveredStars(prev => prev.includes(wish.id) ? prev : [...prev, wish.id]);
    if (wish.type === 'video' || wish.video) {
      soundEngine.pauseForMedia();
    }
    soundEngine.playStarChime(1 + (wish.id * 0.1));
  };
  openWishModalRef.current = openWishModal;

  const closeWishModal = () => {
    soundEngine.playClick();
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setSelectedWish(null);
    soundEngine.resumeAfterMedia();
  };

  const navigateWish = (direction: number) => {
    soundEngine.playClick();
    if (!selectedWish) return;
    const wishes = birthdayConfig.galaxyWishes;
    const currentIndex = wishes.findIndex(w => w.id === selectedWish.id);
    const nextIndex = (currentIndex + direction + wishes.length) % wishes.length;
    const nextWish = wishes[nextIndex];
    setSelectedWish(nextWish);
    setDiscoveredStars(prev => prev.includes(nextWish.id) ? prev : [...prev, nextWish.id]);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05060D, 0.045);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Background Starfield
    const starCount = 3500;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const palette = [
      new THREE.Color('#4388FF'),
      new THREE.Color('#8A5CFF'),
      new THREE.Color('#DCE5F5'),
      new THREE.Color('#E9C477'),
      new THREE.Color('#FFFFFF')
    ];

    for (let i = 0; i < starCount; i++) {
      const radius = 2 + Math.random() * 25;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = radius * Math.cos(phi);

      const color = palette[Math.floor(Math.random() * palette.length)];
      starColors[i * 3] = color.r;
      starColors[i * 3 + 1] = color.g;
      starColors[i * 3 + 2] = color.b;
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    // Circular star canvas texture
    const createStarTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.3, 'rgba(200, 220, 255, 0.8)');
        gradient.addColorStop(0.7, 'rgba(67, 136, 255, 0.2)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 32, 32);
      }
      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    const starMaterial = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      map: createStarTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // 3. Interactive Birthday Constellation Stars
    const interactiveGroup = new THREE.Group();
    scene.add(interactiveGroup);

    const interactiveMeshes: { mesh: THREE.Mesh; wish: GalaxyWish }[] = [];

    birthdayConfig.galaxyWishes.forEach((wish) => {
      const starGroup = new THREE.Group();
      starGroup.position.set(wish.coordinates[0], wish.coordinates[1], wish.coordinates[2]);

      // Core sphere
      const coreGeo = new THREE.SphereGeometry(0.14, 16, 16);
      const coreMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(wish.color),
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.userData = { isStar: true, wish };
      starGroup.add(coreMesh);

      // Glow halo
      const haloGeo = new THREE.RingGeometry(0.2, 0.32, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(wish.color),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      starGroup.add(haloMesh);

      interactiveGroup.add(starGroup);
      interactiveMeshes.push({ mesh: coreMesh, wish });
    });

    // 4. Secret Easter Egg Prism
    const eggGeo = new THREE.IcosahedronGeometry(0.18, 0);
    const eggMat = new THREE.MeshStandardMaterial({
      color: 0xE9C477,
      emissive: 0x8A5CFF,
      emissiveIntensity: 0.8,
      roughness: 0.1,
      metalness: 0.9,
      wireframe: true
    });
    const eggMesh = new THREE.Mesh(eggGeo, eggMat);
    eggMesh.position.set(3.8, 2.6, -1.0);
    eggMesh.userData = { isEgg: true };
    scene.add(eggMesh);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0x4388FF, 2, 20);
    pointLight.position.set(0, 0, 5);
    scene.add(pointLight);

    // 5. Interaction (Raycasting & Parallax)
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      targetX = mouse.x * 0.4;
      targetY = mouse.y * 0.4;

      if (!interactive) return;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects([
        ...interactiveMeshes.map(m => m.mesh),
        eggMesh
      ]);

      if (intersects.length > 0) {
        document.body.style.cursor = 'pointer';
        const hit = intersects[0].object;
        if (hit.userData.isStar) {
          const isPhoto = hit.userData.wish.type === 'photo' || hit.userData.wish.image;
          setHoveredStarName(`⭐ ${hit.userData.wish.starName} // CLICK TO ${isPhoto ? 'VIEW PHOTO' : 'PLAY VIDEO'}`);
        } else if (hit.userData.isEgg) {
          setHoveredStarName('??? [REDACTED BEACON]');
        }
      } else {
        document.body.style.cursor = 'default';
        setHoveredStarName(null);
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (!interactive) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const clickMouse = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );

      raycaster.setFromCamera(clickMouse, camera);
      const intersects = raycaster.intersectObjects([
        ...interactiveMeshes.map(m => m.mesh),
        eggMesh
      ]);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hit.userData.isStar) {
          const wish = hit.userData.wish as GalaxyWish;
          openWishModalRef.current(wish);
        } else if (hit.userData.isEgg) {
          setEasterEggFound(true);
          setShowEggModal(true);
          soundEngine.playFanfare();
          if (onDiscoverEgg) onDiscoverEgg();
        }
      }
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousemove', handleMouseMove);
    domElement.addEventListener('click', handleClick);

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // 6. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Slow majestic universe drift
      starField.rotation.y = elapsedTime * 0.02;
      starField.rotation.x = Math.sin(elapsedTime * 0.015) * 0.05;

      // Parallax smooth interpolation
      camera.position.x += (targetX - camera.position.x) * 0.04;
      camera.position.y += (-targetY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      // Pulse star halo rings
      interactiveGroup.children.forEach((group, idx) => {
        const halo = group.children[1] as THREE.Mesh;
        if (halo) {
          const s = 1 + Math.sin(elapsedTime * 2.5 + idx) * 0.18;
          halo.scale.set(s, s, s);
          halo.rotation.z += 0.01;
        }
      });

      // Rotate Easter Egg prism
      eggMesh.rotation.x = elapsedTime * 0.7;
      eggMesh.rotation.y = elapsedTime * 0.9;
      const eggScale = 1 + Math.sin(elapsedTime * 3) * 0.15;
      eggMesh.scale.set(eggScale, eggScale, eggScale);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousemove', handleMouseMove);
      domElement.removeEventListener('click', handleClick);
      document.body.style.cursor = 'default';

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
    };
  }, [interactive, onDiscoverEgg]);

  return (
    <div className="relative w-full h-full min-h-[550px] flex flex-col justify-between">
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full touch-none" />

      {/* Discovered Counter HUD */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-space-800/85 border border-electric/30 backdrop-blur-md text-xs font-mono text-silver shadow-lg">
        <Compass className="w-4 h-4 text-electric animate-spin-slow" />
        <span>VIDEO BEACONS UNLOCKED:</span>
        <span className="font-bold text-electric">
          {discoveredStars.length} / {birthdayConfig.galaxyWishes.length}
        </span>
      </div>

      {/* Hovered Target Pill */}
      {hoveredStarName && (
        <div className="absolute top-4 right-4 z-10 px-3.5 py-1.5 rounded-full bg-violet/30 border border-violet/40 backdrop-blur-md text-xs font-mono text-silver-light animate-pulse shadow-lg">
          TARGET ACQUIRED: <span className="font-bold text-gold">{hoveredStarName}</span>
        </div>
      )}

      {/* Interactive Quick-Selector Bar at bottom of 3D Canvas */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-center pointer-events-none">
        <div className="flex items-center gap-2 overflow-x-auto max-w-full p-2 rounded-2xl bg-space-950/80 backdrop-blur-md border border-white/10 pointer-events-auto scrollbar-none shadow-2xl">
          <span className="text-[10px] font-mono text-silver/50 uppercase tracking-widest pl-2 pr-1 hidden sm:inline flex items-center gap-1">
            <Film className="w-3.5 h-3.5 text-electric" /> BEACONS:
          </span>
          {birthdayConfig.galaxyWishes.map((wish) => {
            const isUnlocked = discoveredStars.includes(wish.id);
            const isPhoto = wish.type === 'photo' || wish.image;
            return (
              <button
                key={wish.id}
                onClick={() => openWishModal(wish)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap ${
                  selectedWish?.id === wish.id
                    ? 'bg-electric text-white font-bold shadow-[0_0_15px_rgba(67,136,255,0.6)] scale-105'
                    : isUnlocked
                    ? 'bg-space-800/90 text-silver hover:text-white border border-electric/40'
                    : 'bg-space-900/80 text-silver/60 hover:text-white border border-white/5'
                }`}
              >
                {isPhoto ? (
                  <ImageIcon className="w-3 h-3 text-violet-glow shrink-0" />
                ) : (
                  <Play className="w-3 h-3 text-gold shrink-0 fill-gold" />
                )}
                <span>#{wish.id}</span>
                {isUnlocked && <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Video / Photo Popup Modal */}
      <AnimatePresence>
        {selectedWish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-3xl rounded-3xl glass-card border border-electric/40 bg-space-900/95 shadow-2xl overflow-hidden hud-bracket-tl hud-bracket-br flex flex-col max-h-[92vh]"
            >
              {/* Top Accent bar */}
              <div 
                className="h-1.5 w-full shrink-0"
                style={{ backgroundColor: selectedWish.color }}
              />

              {/* Modal Header */}
              <div className="p-4 sm:p-6 pb-2 flex items-center justify-between border-b border-white/10 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-electric/20 border border-electric/40 flex items-center justify-center">
                    {selectedWish.type === 'photo' || selectedWish.image ? (
                      <ImageIcon className="w-4 h-4 text-violet-glow" />
                    ) : (
                      <Film className="w-4 h-4 text-electric" />
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-electric uppercase block">
                      {selectedWish.type === 'photo' || selectedWish.image ? 'CELESTIAL PHOTO' : 'CELESTIAL REEL'} // BEACON #{selectedWish.id}
                    </span>
                    <h3 className="text-lg sm:text-xl font-display font-bold text-white uppercase tracking-tight">
                      {selectedWish.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {selectedWish.tag && (
                    <span className="px-2.5 py-1 rounded-md bg-gold/20 text-gold text-[10px] font-mono uppercase tracking-wider hidden sm:inline">
                      {selectedWish.tag}
                    </span>
                  )}
                  <button
                    onClick={closeWishModal}
                    className="p-2 rounded-full text-silver/60 hover:text-white hover:bg-white/10 transition-colors"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Media Player Container (Video or Photo) */}
              <div className="relative p-3 sm:p-6 flex-1 flex flex-col items-center justify-center bg-black/95 overflow-hidden">
                <div className="relative w-full aspect-video sm:aspect-[16/10] max-h-[55vh] rounded-2xl overflow-hidden bg-black flex items-center justify-center border border-white/10 shadow-2xl">
                  {selectedWish.type === 'photo' || selectedWish.image ? (
                    <img
                      key={selectedWish.image}
                      src={selectedWish.image}
                      alt={selectedWish.title}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <video
                      ref={videoRef}
                      key={selectedWish.video}
                      src={selectedWish.video}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-contain"
                    >
                      Your browser does not support HTML5 video.
                    </video>
                  )}
                </div>

                {/* Caption / Personal Wish message */}
                {selectedWish.message && (
                  <p className="mt-3 text-xs sm:text-sm text-silver/90 font-sans italic text-center max-w-xl leading-relaxed">
                    "{selectedWish.message}"
                  </p>
                )}
              </div>

              {/* Modal Footer Controls */}
              <div className="p-4 sm:p-5 border-t border-white/10 flex items-center justify-between bg-space-950/80 shrink-0">
                <button
                  onClick={() => navigateWish(-1)}
                  className="px-4 py-2 rounded-xl bg-space-800 hover:bg-space-700 text-silver hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1.5 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>PREV BEACON</span>
                </button>

                <div className="text-[11px] font-mono text-silver/50 hidden sm:block">
                  BEACON {selectedWish.id} OF {birthdayConfig.galaxyWishes.length}
                </div>

                <button
                  onClick={() => navigateWish(1)}
                  className="px-4 py-2 rounded-xl bg-electric hover:bg-electric/90 text-white font-mono text-xs font-semibold flex items-center gap-1.5 transition-all shadow-[0_0_15px_rgba(67,136,255,0.4)]"
                >
                  <span>NEXT BEACON</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Secret Easter Egg Modal (SCENE 07) */}
      <AnimatePresence>
        {showEggModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="relative w-full max-w-xl p-8 rounded-2xl bg-gradient-to-b from-[#111A33] to-[#0A1020] border-2 border-gold/60 shadow-[0_0_50px_rgba(233,196,119,0.3)] hud-bracket-tl hud-bracket-br"
            >
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setShowEggModal(false);
                }}
                className="absolute top-4 right-4 p-2 rounded-full text-silver/60 hover:text-gold hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-3 text-xs font-mono text-gold uppercase tracking-widest">
                <Key className="w-4 h-4 animate-bounce" />
                <span>{birthdayConfig.secretEasterEgg.title}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white mb-2 text-gradient-gold">
                {birthdayConfig.secretEasterEgg.subtitle}
              </h3>

              <div className="my-6 p-6 rounded-xl bg-space-950/80 border border-gold/30 text-silver-light text-base sm:text-lg leading-relaxed font-sans">
                {birthdayConfig.secretEasterEgg.message}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-mono text-gold">
                <span>SECRET RELIC #01 UNLOCKED</span>
                <span className="px-2 py-1 bg-gold/20 rounded">LEGEND EXCLUSIVE</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
