import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  RotateCcw,
  AlertTriangle,
  Maximize,
  Minimize,
  Camera,
  SwitchCamera,
  ZoomIn,
  ZoomOut,
  X,
} from 'lucide-react';
import { useArCamera, ArCameraController } from '../hooks/useArCamera';

function useFullscreenToggle() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);
  return { isFullscreen, toggleFullscreen: () => setIsFullscreen((v) => !v) };
}

interface Viewer3DShellProps {
  mountRef: React.RefObject<HTMLDivElement | null>;
  ar: ArCameraController;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onResetCamera: () => void;
  heightClass: string;
  ariaLabel: string;
  badgeContent: React.ReactNode;
}

const Viewer3DShell: React.FC<Viewer3DShellProps> = ({
  mountRef,
  ar,
  isFullscreen,
  onToggleFullscreen,
  onResetCamera,
  heightClass,
  ariaLabel,
  badgeContent,
}) => {
  const expanded = isFullscreen || ar.isArActive;

  return (
    <div
      className={
        expanded
          ? 'fixed inset-0 z-[110] w-screen h-dvh flex flex-col bg-[#0b1324] overflow-hidden select-none'
          : 'relative w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-[#eef2fa] dark:bg-[#0b1324] overflow-hidden select-none'
      }
    >
      <div
        className={
          expanded
            ? 'relative flex-1 w-full min-h-0 overflow-hidden'
            : `relative w-full ${heightClass} overflow-hidden`
        }
      >
        {ar.isArActive && !ar.arError && (
          <video
            ref={ar.videoRef}
            autoPlay
            playsInline
            muted
            className={`absolute inset-0 w-full h-full object-cover ${
              ar.facingMode === 'user' ? '-scale-x-100' : ''
            }`}
          />
        )}

        {ar.isArActive && !ar.arError && (
          <div className="pointer-events-none absolute inset-4 z-10">
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-emerald-400/80 rounded-tl-md" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-emerald-400/80 rounded-tr-md" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-emerald-400/80 rounded-bl-md" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-emerald-400/80 rounded-br-md" />
          </div>
        )}

        <div
          ref={mountRef}
          className="relative z-10 w-full h-full"
          aria-label={ariaLabel}
        />

        {ar.isArActive && ar.arError && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-md rounded-xl bg-white dark:bg-slate-900 border border-amber-400 p-3.5 shadow-lg text-center space-y-2">
            <div className="text-xs sm:text-sm font-semibold text-amber-800 dark:text-amber-200">
              {ar.arError}
            </div>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => ar.startAr()}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
              >
                Cuba Semula
              </button>
              <button
                type="button"
                onClick={ar.stopAr}
                className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-semibold cursor-pointer"
              >
                Tutup AR
              </button>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute top-2 left-2 z-20 flex flex-wrap items-center gap-1.5">
          {ar.isArActive && (
            <div className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold shadow-xs">
              MOD AR
            </div>
          )}
          <div className="px-2.5 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200">
            {badgeContent}
          </div>
        </div>

        <div className="absolute bottom-2 right-2 z-20 flex flex-wrap items-center justify-end gap-1.5">
          {ar.isArActive ? (
            <>
              <button
                type="button"
                onClick={() => ar.adjustScale(-0.15)}
                className="inline-flex items-center px-2 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500 cursor-pointer"
                title="Kecilkan saiz AR"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => ar.adjustScale(0.15)}
                className="inline-flex items-center px-2 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500 cursor-pointer"
                title="Besarkan saiz AR"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={ar.flipCamera}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500 cursor-pointer"
                title="Tukar kamera"
              >
                <SwitchCamera className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span className="hidden sm:inline">Kamera</span>
              </button>
              <button
                type="button"
                onClick={onResetCamera}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={ar.stopAr}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
              >
                <X className="w-3 h-3" />
                <span>Tutup AR</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onResetCamera}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer"
                title="Set semula kamera 3D"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset 3D</span>
              </button>
              <button
                type="button"
                onClick={() => ar.startAr('environment')}
                disabled={ar.isStarting}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold cursor-pointer disabled:opacity-60"
                title="Buka Mod AR menggunakan kamera"
              >
                <Camera className="w-3 h-3" />
                <span>{ar.isStarting ? '...' : 'Mod AR'}</span>
              </button>
              <button
                type="button"
                onClick={onToggleFullscreen}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold cursor-pointer"
                title={isFullscreen ? 'Keluar skrin penuh (Esc)' : 'Skrin penuh 3D'}
              >
                {isFullscreen ? (
                  <Minimize className="w-3 h-3" />
                ) : (
                  <Maximize className="w-3 h-3" />
                )}
                <span>{isFullscreen ? 'Keluar' : 'Skrin Penuh'}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// SHARED STUDIO THREE.JS SETUP HELPERS
// =============================================================================

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl =
      (probe.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probe.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = ext
      ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
      : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      rendererStr
    );
  } catch {
    return true;
  }
}

interface StudioContext {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  controls: OrbitControls;
  isSoftwareGl: boolean;
  startLoop: (onFrame: (dt: number, elapsed: number) => void) => void;
  setArMode: (active: boolean, scale: number, contentRoot?: THREE.Object3D) => void;
  resetCamera: () => void;
  dispose: () => void;
}

function createStudioScene(
  container: HTMLDivElement,
  camPos: THREE.Vector3,
  camTarget: THREE.Vector3,
  minDist = 3.2,
  maxDist = 13.0
): StudioContext {
  const isSoftwareGl = detectSoftwareWebGL();
  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    alpha: true,
  });

  const width = Math.max(container.clientWidth, 280);
  const height = Math.max(container.clientHeight, 240);
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(
    isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
  );
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.cursor = 'grab';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const envRT = pmrem.fromScene(envScene, 0.04);
  scene.environment = envRT.texture;
  envScene.dispose();
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
  camera.position.copy(camPos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(camTarget);
  controls.enableDamping = true;
  controls.dampingFactor = 0.075;
  controls.enablePan = false;
  controls.minDistance = minDist;
  controls.maxDistance = maxDist;
  controls.maxPolarAngle = Math.PI * 0.52;
  controls.minPolarAngle = 0.2;
  controls.update();

  const lightBg = new THREE.Color('#eef2fa');
  const darkBg = new THREE.Color('#0b1324');
  let arActiveFlag = false;
  let arTargetScale = 1;
  let arScaleRoot: THREE.Object3D | null = null;
  let arCurrentScale = 1;

  const syncTheme = () => {
    if (arActiveFlag) {
      scene.background = null;
      renderer.setClearColor(0x000000, 0);
      return;
    }
    const isDark = document.documentElement.classList.contains('dark');
    scene.background = isDark ? darkBg : lightBg;
    renderer.setClearAlpha(1);
  };
  syncTheme();
  const themeObserver = new MutationObserver(syncTheme);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });

  // 3-point studio lighting
  const hemi = new THREE.HemisphereLight('#f0f6ff', '#334155', 0.7);
  scene.add(hemi);

  const key = new THREE.DirectionalLight('#fff6eb', 2.05);
  key.position.set(5.0, 7.5, 5.5);
  key.castShadow = !isSoftwareGl;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 22;
  key.shadow.camera.left = -5.5;
  key.shadow.camera.right = 5.5;
  key.shadow.camera.top = 4.5;
  key.shadow.camera.bottom = -4.5;
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.02;
  scene.add(key);

  const rim = new THREE.DirectionalLight('#7dd3fc', 0.85);
  rim.position.set(-5.0, 3.5, -4.5);
  scene.add(rim);

  // Subtle grounded studio bench platform
  const benchMat = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.82,
    metalness: 0.08,
  });
  const benchDarkColor = new THREE.Color('#162036');
  const benchLightColor = new THREE.Color('#dde5f2');
  const syncBench = () => {
    const isDark = document.documentElement.classList.contains('dark');
    benchMat.color.copy(isDark ? benchDarkColor : benchLightColor);
  };
  syncBench();
  const benchObserver = new MutationObserver(syncBench);
  benchObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });

  const benchMesh = new THREE.Mesh(
    new THREE.BoxGeometry(7.8, 0.16, 4.2),
    benchMat
  );
  benchMesh.position.set(0, -1.28, 0);
  benchMesh.receiveShadow = !isSoftwareGl;
  scene.add(benchMesh);

  let isGliding = false;
  const onControlStart = () => {
    isGliding = false;
  };
  controls.addEventListener('start', onControlStart);

  const resizeObserver = new ResizeObserver(() => {
    const w = Math.max(container.clientWidth, 240);
    const h = Math.max(container.clientHeight, 220);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  });
  resizeObserver.observe(container);

  let contextLost = false;
  const onLost = (e: Event) => {
    e.preventDefault();
    contextLost = true;
  };
  const onRestored = () => {
    contextLost = false;
  };
  renderer.domElement.addEventListener('webglcontextlost', onLost);
  renderer.domElement.addEventListener('webglcontextrestored', onRestored);

  const glCtx = renderer.getContext();
  let disposed = false;
  let rafId = 0;
  let timeoutId = 0;

  const scheduleNext = (fn: FrameRequestCallback) => {
    if (disposed) return;
    if (!isSoftwareGl) {
      rafId = requestAnimationFrame(fn);
      return;
    }
    if ('fenceSync' in glCtx) {
      const gl2 = glCtx as WebGL2RenderingContext;
      const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (sync) {
        gl2.flush();
        const poll = () => {
          if (disposed) {
            gl2.deleteSync(sync);
            return;
          }
          const status = gl2.clientWaitSync(sync, 0, 0);
          if (status === gl2.TIMEOUT_EXPIRED) {
            timeoutId = window.setTimeout(poll, 16);
            return;
          }
          gl2.deleteSync(sync);
          timeoutId = window.setTimeout(() => {
            if (!disposed) rafId = requestAnimationFrame(fn);
          }, 80);
        };
        timeoutId = window.setTimeout(poll, 16);
        return;
      }
    }
    timeoutId = window.setTimeout(() => {
      if (!disposed) rafId = requestAnimationFrame(fn);
    }, 80);
  };

  const startLoop = (onFrame: (dt: number, elapsed: number) => void) => {
    let prev = performance.now();
    let elapsed = 0;
    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      elapsed += dt;

      if (!contextLost) {
        if (isGliding) {
          camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            camPos.x,
            5.5,
            dt
          );
          camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            camPos.y,
            5.5,
            dt
          );
          camera.position.z = THREE.MathUtils.damp(
            camera.position.z,
            camPos.z,
            5.5,
            dt
          );
          controls.target.x = THREE.MathUtils.damp(
            controls.target.x,
            camTarget.x,
            5.5,
            dt
          );
          controls.target.y = THREE.MathUtils.damp(
            controls.target.y,
            camTarget.y,
            5.5,
            dt
          );
          controls.target.z = THREE.MathUtils.damp(
            controls.target.z,
            camTarget.z,
            5.5,
            dt
          );
          if (camera.position.distanceTo(camPos) < 0.03) {
            isGliding = false;
          }
        }
        if (arScaleRoot) {
          arCurrentScale = THREE.MathUtils.damp(
            arCurrentScale,
            arActiveFlag ? arTargetScale : 1,
            8,
            dt
          );
          arScaleRoot.scale.setScalar(arCurrentScale);
        }
        onFrame(dt, elapsed);
        controls.update();
        renderer.render(scene, camera);
      }
      scheduleNext(tick);
    };
    scheduleNext(tick);
  };

  const setArMode = (
    active: boolean,
    scale: number,
    contentRoot?: THREE.Object3D
  ) => {
    arActiveFlag = active;
    arTargetScale = scale;
    if (contentRoot) arScaleRoot = contentRoot;
    benchMesh.visible = !active;
    syncTheme();
  };

  const resetCamera = () => {
    isGliding = true;
  };

  const dispose = () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    clearTimeout(timeoutId);
    resizeObserver.disconnect();
    themeObserver.disconnect();
    benchObserver.disconnect();
    controls.removeEventListener('start', onControlStart);
    controls.dispose();
    renderer.domElement.removeEventListener('webglcontextlost', onLost);
    renderer.domElement.removeEventListener('webglcontextrestored', onRestored);
    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material?.dispose();
        }
      }
    });
    envRT.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  };

  return {
    renderer,
    scene,
    camera,
    controls,
    isSoftwareGl,
    startLoop,
    setArMode,
    resetCamera,
    dispose,
  };
}

// Helper: 3D curved insulated wire + animated luminous current beads
interface AnimatedWire3D {
  curve: THREE.CatmullRomCurve3;
  beads: THREE.Mesh[];
  wireMat: THREE.MeshStandardMaterial;
  beadMat: THREE.MeshBasicMaterial;
  update: (phase: number, active: boolean, reverse?: boolean) => void;
}

function createAnimatedWire(
  parent: THREE.Object3D,
  points: THREE.Vector3[],
  radius: number,
  wireColor: string,
  beadColor: string,
  beadCount = 5
): AnimatedWire3D {
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.12);
  const tubeGeo = new THREE.TubeGeometry(curve, 36, radius, 10, false);
  const wireMat = new THREE.MeshStandardMaterial({
    color: wireColor,
    roughness: 0.42,
    metalness: 0.25,
  });
  const wireMesh = new THREE.Mesh(tubeGeo, wireMat);
  parent.add(wireMesh);

  const beadGeo = new THREE.SphereGeometry(radius * 1.95, 10, 10);
  const beadMat = new THREE.MeshBasicMaterial({ color: beadColor });
  const beads: THREE.Mesh[] = [];
  for (let i = 0; i < beadCount; i++) {
    const b = new THREE.Mesh(beadGeo, beadMat);
    parent.add(b);
    beads.push(b);
  }

  const tmpPos = new THREE.Vector3();
  const update = (phase: number, active: boolean, reverse = false) => {
    wireMat.emissive.set(active ? beadColor : '#000000');
    wireMat.emissiveIntensity = active ? 0.25 : 0;
    for (let i = 0; i < beads.length; i++) {
      const b = beads[i];
      b.visible = active;
      if (active) {
        let t = (phase + i / beads.length) % 1;
        if (reverse) t = 1 - t;
        curve.getPointAt(Math.max(0, Math.min(1, t)), tmpPos);
        b.position.copy(tmpPos);
      }
    }
  };

  return { curve, beads, wireMat, beadMat, update };
}

// Reusable compact industrial 3D motor mesh for control panels & lab rigs
function createMiniMotor3D(
  castShadow: boolean
): { group: THREE.Group; spinPart: THREE.Group; coilMat: THREE.MeshStandardMaterial } {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: '#2b4c7e',
    metalness: 0.42,
    roughness: 0.45,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    metalness: 0.45,
    roughness: 0.5,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#e2e8f0',
    metalness: 0.9,
    roughness: 0.2,
  });
  const coilMat = new THREE.MeshStandardMaterial({
    color: '#d97706',
    metalness: 0.82,
    roughness: 0.26,
  });

  // Main housing barrel
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.62, 1.28, 32).rotateZ(Math.PI / 2),
    bodyMat
  );
  barrel.castShadow = castShadow;
  group.add(barrel);

  // Cooling fins
  const finGeo = new THREE.BoxGeometry(1.16, 0.035, 0.1);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    if (Math.abs(a - Math.PI * 1.5) < 0.45 || Math.abs(a - Math.PI * 0.5) < 0.35)
      continue;
    const fin = new THREE.Mesh(finGeo, bodyMat);
    fin.position.set(0, 0.65 * Math.sin(a), -0.65 * Math.cos(a));
    fin.rotation.x = a;
    group.add(fin);
  }

  // Mounting base
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.16, 0.96), darkMat);
  base.position.set(0, -0.64, 0);
  group.add(base);

  // Top terminal box
  const tbox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.38), darkMat);
  tbox.position.set(0, 0.72, 0);
  group.add(tbox);

  // Front glowing copper indicator ring
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.055, 12, 28),
    coilMat
  );
  ring.rotation.y = Math.PI / 2;
  ring.position.set(0.64, 0, 0);
  group.add(ring);

  // Spinning rotor shaft + indicator pulley
  const spinPart = new THREE.Group();
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.75, 20).rotateZ(Math.PI / 2),
    steelMat
  );
  shaft.position.set(0.92, 0, 0);
  spinPart.add(shaft);

  const pulley = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.14, 24).rotateZ(Math.PI / 2),
    darkMat
  );
  pulley.position.set(1.08, 0, 0);
  spinPart.add(pulley);

  // Bright yellow/cyan stripe blades on pulley face so spinning is unmistakable
  const stripeMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
  for (let s = 0; s < 3; s++) {
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.44, 0.06),
      stripeMat
    );
    spoke.position.set(1.16, 0, 0);
    spoke.rotation.x = (s / 3) * Math.PI;
    spinPart.add(spoke);
  }
  group.add(spinPart);

  return { group, spinPart, coilMat };
}

function WebGLFallbackBox({ onFallback2D }: { onFallback2D?: () => void }) {
  return (
    <div className="w-full h-[300px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-5 text-center gap-3">
      <AlertTriangle className="w-7 h-7 text-amber-500" />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        Paparan 3D WebGL tidak disokong pada pelayar ini.
      </p>
      {onFallback2D && (
        <button
          type="button"
          onClick={onFallback2D}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
        >
          Tukar ke Paparan 2D
        </button>
      )}
    </div>
  );
}

// =============================================================================
// 1. INDUCTION / SYNCHRONOUS & CENTRIFUGAL SWITCH 3D SIMULATOR (Module 2 Page 2)
// =============================================================================

export interface InductionSim3DProps {
  simMode: 'aruhan' | 'segerak';
  powerOn: boolean;
  speedPct: number;
  startWindingReversed: boolean;
  centrifugalSwitchClosed: boolean;
  onFallback2D?: () => void;
}

export const InductionSim3D: React.FC<InductionSim3DProps> = ({
  simMode,
  powerOn,
  speedPct,
  startWindingReversed,
  centrifugalSwitchClosed,
  onFallback2D,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const studioRef = useRef<StudioContext | null>(null);
  const rootRef = useRef<THREE.Group | null>(null);
  const [err, setErr] = useState(false);
  const { isFullscreen, toggleFullscreen } = useFullscreenToggle();
  const ar = useArCamera();

  const stateRef = useRef({
    simMode,
    powerOn,
    speedPct,
    startWindingReversed,
    centrifugalSwitchClosed,
  });

  useEffect(() => {
    stateRef.current = {
      simMode,
      powerOn,
      speedPct,
      startWindingReversed,
      centrifugalSwitchClosed,
    };
  }, [simMode, powerOn, speedPct, startWindingReversed, centrifugalSwitchClosed]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let studio: StudioContext;
    try {
      studio = createStudioScene(
        container,
        new THREE.Vector3(0.4, 2.55, 5.75),
        new THREE.Vector3(0.15, 0.05, 0),
        3.2,
        11.5
      );
      studioRef.current = studio;
    } catch {
      setErr(true);
      return;
    }

    const { scene, isSoftwareGl } = studio;
    const root = new THREE.Group();
    rootRef.current = root;
    scene.add(root);

    // --- LEFT: Open-Face 3D Stator + Rotating Field + Rotor ---
    const motorGroup = new THREE.Group();
    motorGroup.position.set(-1.15, 0.12, 0);
    root.add(motorGroup);

    const frameMat = new THREE.MeshStandardMaterial({
      color: '#334155',
      metalness: 0.55,
      roughness: 0.42,
    });
    const runCoilMat = new THREE.MeshStandardMaterial({
      color: '#4f46e5',
      metalness: 0.55,
      roughness: 0.28,
    });
    const startCoilMat = new THREE.MeshStandardMaterial({
      color: '#d97706',
      metalness: 0.6,
      roughness: 0.28,
    });

    // Outer stator ring
    const statorRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.16, 18, 48),
      frameMat
    );
    statorRing.castShadow = !isSoftwareGl;
    motorGroup.add(statorRing);

    // Pedestal stand
    const motorStand = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.22, 0.72),
      frameMat
    );
    motorStand.position.set(0, -1.24, 0);
    motorGroup.add(motorStand);

    // Top & Bottom Running Windings (Belitan Larian)
    const runCoilGeo = new THREE.BoxGeometry(0.68, 0.3, 0.46);
    const runTop = new THREE.Mesh(runCoilGeo, runCoilMat);
    runTop.position.set(0, 0.92, 0);
    const runBot = new THREE.Mesh(runCoilGeo, runCoilMat);
    runBot.position.set(0, -0.92, 0);
    motorGroup.add(runTop, runBot);

    // Left & Right Start Windings (Belitan Pemula)
    const startCoilGeo = new THREE.BoxGeometry(0.3, 0.64, 0.46);
    const startLeft = new THREE.Mesh(startCoilGeo, startCoilMat);
    startLeft.position.set(-0.92, 0, 0);
    const startRight = new THREE.Mesh(startCoilGeo, startCoilMat);
    startRight.position.set(0.92, 0, 0);
    motorGroup.add(startLeft, startRight);

    // Rotating Magnetic Field Visual Ring (glowing cyan arrows)
    const fieldGroup = new THREE.Group();
    const fieldRingMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.75,
    });
    const fieldTorus = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.028, 8, 40),
      fieldRingMat
    );
    fieldGroup.add(fieldTorus);
    const arrowConeGeo = new THREE.ConeGeometry(0.085, 0.22, 12);
    [0, Math.PI].forEach((a) => {
      const cone = new THREE.Mesh(arrowConeGeo, fieldRingMat);
      cone.position.set(0.76 * Math.cos(a), 0.76 * Math.sin(a), 0.04);
      cone.rotation.z = a;
      fieldGroup.add(cone);
    });
    motorGroup.add(fieldGroup);

    // Induction Squirrel-Cage Rotor
    const inductionRotor = new THREE.Group();
    const rotorDrum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 0.52, 32).rotateX(Math.PI / 2),
      new THREE.MeshStandardMaterial({
        color: '#94a3b8',
        metalness: 0.82,
        roughness: 0.26,
      })
    );
    inductionRotor.add(rotorDrum);
    const barMat = new THREE.MeshStandardMaterial({
      color: '#ea580c',
      metalness: 0.85,
      roughness: 0.24,
    });
    const barGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.58, 10).rotateX(
      Math.PI / 2
    );
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.position.set(0.55 * Math.cos(a), 0.55 * Math.sin(a), 0);
      inductionRotor.add(bar);
    }
    const rotorMarker = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.48, 0.06),
      new THREE.MeshBasicMaterial({ color: '#14b8a6' })
    );
    rotorMarker.position.set(0, 0.22, 0.28);
    inductionRotor.add(rotorMarker);
    motorGroup.add(inductionRotor);

    // Synchronous Permanent-Magnet Rotor (Red N / Blue S bar)
    const syncRotor = new THREE.Group();
    const northHalf = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.54, 0.44),
      new THREE.MeshStandardMaterial({
        color: '#ef4444',
        metalness: 0.35,
        roughness: 0.35,
      })
    );
    northHalf.position.set(0, 0.27, 0);
    const southHalf = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.54, 0.44),
      new THREE.MeshStandardMaterial({
        color: '#2563eb',
        metalness: 0.35,
        roughness: 0.35,
      })
    );
    southHalf.position.set(0, -0.27, 0);
    const hubPin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.52, 20).rotateX(Math.PI / 2),
      new THREE.MeshStandardMaterial({
        color: '#e2e8f0',
        metalness: 0.9,
        roughness: 0.2,
      })
    );
    syncRotor.add(northHalf, southHalf, hubPin);
    motorGroup.add(syncRotor);

    // --- RIGHT: Live 3D Centrifugal Switch Rig & 240V Terminal Block ---
    const switchRig = new THREE.Group();
    switchRig.position.set(1.65, -0.05, 0);
    root.add(switchRig);

    const rigBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.16, 1.25),
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        roughness: 0.65,
        metalness: 0.2,
      })
    );
    rigBase.position.set(0, -1.07, 0);
    switchRig.add(rigBase);

    // Rotating governor disc + brass flyweights
    const govGroup = new THREE.Group();
    govGroup.position.set(-0.42, -0.1, 0);
    switchRig.add(govGroup);

    const brassMat = new THREE.MeshStandardMaterial({
      color: '#eab308',
      metalness: 0.85,
      roughness: 0.22,
    });
    const copperContactMat = new THREE.MeshStandardMaterial({
      color: '#f97316',
      metalness: 0.85,
      roughness: 0.22,
    });

    const govDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 0.1, 24).rotateX(Math.PI / 2),
      frameMat
    );
    govGroup.add(govDisc);

    const wTop = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.14), brassMat);
    const wBot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.14), brassMat);
    govGroup.add(wTop, wBot);

    // Mechanical knife-blade switch contact arm
    const contactPostL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.38, 16),
      brassMat
    );
    contactPostL.position.set(0.18, -0.82, 0.22);
    const contactPostR = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.38, 16),
      brassMat
    );
    contactPostR.position.set(0.76, -0.82, 0.22);
    switchRig.add(contactPostL, contactPostR);

    const switchBladePivot = new THREE.Group();
    switchBladePivot.position.set(0.18, -0.62, 0.22);
    const switchBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.06, 0.1),
      copperContactMat
    );
    switchBlade.position.set(0.31, 0, 0);
    switchBladePivot.add(switchBlade);
    switchRig.add(switchBladePivot);

    // Status Beacon Lamp on switch rig
    const lampMat = new THREE.MeshStandardMaterial({
      color: '#22c55e',
      emissive: '#22c55e',
      emissiveIntensity: 0.8,
      roughness: 0.25,
    });
    const lampBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 16),
      lampMat
    );
    lampBulb.position.set(0.55, 0.45, -0.15);
    const lampPost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.12, 1.38, 16),
      frameMat
    );
    lampPost.position.set(0.55, -0.32, -0.15);
    switchRig.add(lampBulb, lampPost);

    // Animated 3D wires connecting Stator to Centrifugal Switch
    const runWire = createAnimatedWire(
      root,
      [
        new THREE.Vector3(-1.15, 1.12, 0),
        new THREE.Vector3(0.35, 1.28, -0.25),
        new THREE.Vector3(2.2, 0.45, -0.15),
      ],
      0.032,
      '#4f46e5',
      '#60a5fa',
      5
    );
    const startWire = createAnimatedWire(
      root,
      [
        new THREE.Vector3(-0.2, 0.12, 0.12),
        new THREE.Vector3(0.75, -0.25, 0.22),
        new THREE.Vector3(1.83, -0.62, 0.22),
      ],
      0.03,
      '#d97706',
      '#fbbf24',
      4
    );

    let wirePhase = 0;
    let switchLift = 0;

    studio.startLoop((dt) => {
      const s = stateRef.current;
      const dir = s.startWindingReversed ? 1 : -1; // right-hand Z rotation: -1 = CW, +1 = CCW
      const runActive = s.powerOn;
      const startActive =
        s.powerOn && s.simMode === 'aruhan' && s.centrifugalSwitchClosed;

      inductionRotor.visible = s.simMode === 'aruhan';
      syncRotor.visible = s.simMode === 'segerak';

      // Coil emissive glow
      runCoilMat.emissive.set(runActive ? '#4f46e5' : '#000000');
      runCoilMat.emissiveIntensity = runActive ? 0.55 : 0;
      startCoilMat.emissive.set(startActive ? '#f59e0b' : '#000000');
      startCoilMat.emissiveIntensity = startActive ? 0.65 : 0;

      // Field & rotor spin
      fieldGroup.visible = s.powerOn;
      if (s.powerOn) {
        fieldGroup.rotation.z += 2.6 * dir * dt;
        const speedRatio =
          s.simMode === 'segerak'
            ? s.speedPct >= 85
              ? 1
              : s.speedPct / 100
            : (s.speedPct / 100) * 0.94;
        const rStep = 2.6 * speedRatio * dir * dt;
        inductionRotor.rotation.z += rStep;
        syncRotor.rotation.z += rStep;
        govGroup.rotation.z += rStep * 1.4;
        wirePhase = (wirePhase + dt * 0.65) % 1;
      }

      // Centrifugal flyweights expand & switch blade lifts open when speed >= 75%
      const openTarget = s.centrifugalSwitchClosed ? 0 : 1;
      switchLift = THREE.MathUtils.damp(switchLift, openTarget, 8, dt);
      const rad = 0.26 + (s.speedPct / 100) * 0.16;
      wTop.position.set(0, rad, 0.08);
      wBot.position.set(0, -rad, 0.08);
      switchBladePivot.rotation.z = switchLift * 0.72;

      // Beacon lamp color (amber = start active, green = run only, slate = off)
      if (!s.powerOn) {
        lampMat.color.set('#475569');
        lampMat.emissive.set('#000000');
        lampMat.emissiveIntensity = 0;
      } else if (startActive) {
        lampMat.color.set('#f59e0b');
        lampMat.emissive.set('#f59e0b');
        lampMat.emissiveIntensity = 0.95;
      } else {
        lampMat.color.set('#10b981');
        lampMat.emissive.set('#10b981');
        lampMat.emissiveIntensity = 0.95;
      }

      runWire.update(wirePhase, runActive, s.startWindingReversed);
      startWire.update(wirePhase, startActive, s.startWindingReversed);
    });

    return () => {
      studio.dispose();
      studioRef.current = null;
      rootRef.current = null;
    };
  }, []);

  useEffect(() => {
    studioRef.current?.setArMode(
      ar.isArActive,
      ar.arScale,
      rootRef.current ?? undefined
    );
  }, [ar.isArActive, ar.arScale]);

  if (err) return <WebGLFallbackBox onFallback2D={onFallback2D} />;

  return (
    <Viewer3DShell
      mountRef={mountRef}
      ar={ar}
      isFullscreen={isFullscreen}
      onToggleFullscreen={toggleFullscreen}
      onResetCamera={() => studioRef.current?.resetCamera()}
      heightClass="h-[290px] sm:h-[315px]"
      ariaLabel="Simulator 3D Medan Magnet, Pemutar dan Suis Empar"
      badgeContent={
        <>
          {simMode === 'aruhan' ? 'Aruhan 3D' : 'Segerak 3D'} · Suis Empar:{' '}
          <span
            className={
              centrifugalSwitchClosed
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-teal-600 dark:text-teal-400'
            }
          >
            {centrifugalSwitchClosed ? 'TERTUTUP' : 'TERBUKA'}
          </span>
        </>
      }
    />
  );
};

// =============================================================================
// 2. PROCESS CIRCUIT 3D VIEWER (Module 4: Cap-Start-Run, Shaded-Pole, Repulsion)
// =============================================================================

export interface ProcessCircuit3DProps {
  scenarioId: string;
  stepIdx: number;
  speedPct: number;
  switchClosed: boolean | null;
  onFallback2D?: () => void;
}

export const ProcessCircuit3D: React.FC<ProcessCircuit3DProps> = ({
  scenarioId,
  stepIdx,
  speedPct,
  switchClosed,
  onFallback2D,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const studioRef = useRef<StudioContext | null>(null);
  const rootRef = useRef<THREE.Group | null>(null);
  const [err, setErr] = useState(false);
  const { isFullscreen, toggleFullscreen } = useFullscreenToggle();
  const ar = useArCamera();

  const propsRef = useRef({ scenarioId, stepIdx, speedPct, switchClosed });
  useEffect(() => {
    propsRef.current = { scenarioId, stepIdx, speedPct, switchClosed };
  }, [scenarioId, stepIdx, speedPct, switchClosed]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let studio: StudioContext;
    try {
      studio = createStudioScene(
        container,
        new THREE.Vector3(0.55, 2.75, 5.85),
        new THREE.Vector3(0, -0.05, 0),
        3.0,
        12.0
      );
      studioRef.current = studio;
    } catch {
      setErr(true);
      return;
    }

    const { scene, isSoftwareGl } = studio;
    const root = new THREE.Group();
    rootRef.current = root;
    scene.add(root);

    // --- SCENARIO A: CAPACITOR START-RUN 3D RIG ---
    const capGroup = new THREE.Group();
    root.add(capGroup);

    const supplyMat = new THREE.MeshStandardMaterial({
      color: '#1e3a8a',
      metalness: 0.35,
      roughness: 0.45,
    });
    const supplyBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.95, 0.85),
      supplyMat
    );
    supplyBox.position.set(-2.45, -0.68, 0);
    supplyBox.castShadow = !isSoftwareGl;
    capGroup.add(supplyBox);

    // C1 Start Capacitor (large dark indigo electrolytic can)
    const c1Mat = new THREE.MeshStandardMaterial({
      color: '#1e40af',
      metalness: 0.55,
      roughness: 0.3,
    });
    const c1Can = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 1.05, 24),
      c1Mat
    );
    c1Can.position.set(-0.95, -0.62, 0.52);
    c1Can.castShadow = !isSoftwareGl;
    capGroup.add(c1Can);

    // C2 Run Capacitor (sleek metallic silver-teal cylinder)
    const c2Mat = new THREE.MeshStandardMaterial({
      color: '#0f766e',
      metalness: 0.65,
      roughness: 0.25,
    });
    const c2Can = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.92, 24),
      c2Mat
    );
    c2Can.position.set(-0.95, -0.68, -0.58);
    c2Can.castShadow = !isSoftwareGl;
    capGroup.add(c2Can);

    // Centrifugal Switch Lever in front of C1
    const csPivot = new THREE.Group();
    csPivot.position.set(-0.22, -0.25, 0.52);
    const csBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.07, 0.1),
      new THREE.MeshStandardMaterial({
        color: '#f59e0b',
        metalness: 0.85,
        roughness: 0.22,
      })
    );
    csBlade.position.set(0.34, 0, 0);
    csPivot.add(csBlade);
    capGroup.add(csPivot);

    const capMotor = createMiniMotor3D(!isSoftwareGl);
    capMotor.group.position.set(1.65, -0.42, 0);
    capGroup.add(capMotor.group);

    const capMainWire = createAnimatedWire(
      capGroup,
      [
        new THREE.Vector3(-2.45, -0.18, -0.25),
        new THREE.Vector3(-0.95, 0.25, -0.58),
        new THREE.Vector3(1.65, 0.35, -0.12),
      ],
      0.036,
      '#0d9488',
      '#2dd4bf',
      6
    );
    const capStartWire = createAnimatedWire(
      capGroup,
      [
        new THREE.Vector3(-2.45, -0.18, 0.25),
        new THREE.Vector3(-0.95, 0.05, 0.52),
        new THREE.Vector3(0.45, -0.25, 0.52),
        new THREE.Vector3(1.65, 0.28, 0.14),
      ],
      0.034,
      '#d97706',
      '#fbbf24',
      6
    );

    // --- SCENARIO B: SHADED-POLE 3D RIG ---
    const shadedGroup = new THREE.Group();
    root.add(shadedGroup);

    const coreSteelMat = new THREE.MeshStandardMaterial({
      color: '#475569',
      metalness: 0.72,
      roughness: 0.35,
    });
    const exciteCoilMat = new THREE.MeshStandardMaterial({
      color: '#c2571d',
      metalness: 0.85,
      roughness: 0.24,
    });
    const shadeRingMat = new THREE.MeshStandardMaterial({
      color: '#f59e0b',
      metalness: 0.9,
      roughness: 0.18,
    });

    // Left vertical core leg + primary copper excitation coil
    const leftLeg = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 2.2, 0.75),
      coreSteelMat
    );
    leftLeg.position.set(-1.65, 0.0, 0);
    const exciteCoil = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 1.25, 1.05),
      exciteCoilMat
    );
    exciteCoil.position.set(-1.65, 0.0, 0);
    // Top & bottom pole arms embracing central rotor
    const topArm = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 0.45, 0.75),
      coreSteelMat
    );
    topArm.position.set(-0.15, 0.88, 0);
    const botArm = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 0.45, 0.75),
      coreSteelMat
    );
    botArm.position.set(-0.15, -0.88, 0);
    shadedGroup.add(leftLeg, exciteCoil, topArm, botArm);

    // Thick copper shading rings embedded on trailing right side of poles!
    const shadeRingGeo = new THREE.TorusGeometry(0.28, 0.065, 12, 24);
    const topShadeRing = new THREE.Mesh(shadeRingGeo, shadeRingMat);
    topShadeRing.position.set(1.18, 0.88, 0);
    topShadeRing.rotation.y = Math.PI / 2;
    const botShadeRing = new THREE.Mesh(shadeRingGeo, shadeRingMat);
    botShadeRing.position.set(1.18, -0.88, 0);
    botShadeRing.rotation.y = Math.PI / 2;
    shadedGroup.add(topShadeRing, botShadeRing);

    // Spinning squirrel-cage rotor inside shaded pole gap
    const shadedRotor = new THREE.Group();
    shadedRotor.position.set(0.65, 0, 0);
    const sRotorDrum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.54, 0.54, 0.82, 32).rotateX(Math.PI / 2),
      new THREE.MeshStandardMaterial({
        color: '#94a3b8',
        metalness: 0.82,
        roughness: 0.24,
      })
    );
    shadedRotor.add(sRotorDrum);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const bar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 0.88, 10).rotateX(Math.PI / 2),
        exciteCoilMat
      );
      bar.position.set(0.53 * Math.cos(a), 0.53 * Math.sin(a), 0);
      shadedRotor.add(bar);
    }
    shadedGroup.add(shadedRotor);

    // Sweeping flux wave bar showing shift from unshaded -> shaded side
    const fluxSweepBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 1.38, 0.92),
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.35,
      })
    );
    fluxSweepBar.position.set(0.65, 0, 0);
    shadedGroup.add(fluxSweepBar);

    // --- SCENARIO C: REPULSION MOTOR 3D RIG ---
    const repGroup = new THREE.Group();
    root.add(repGroup);

    const poleTopMat = new THREE.MeshStandardMaterial({
      color: '#dc2626',
      metalness: 0.4,
      roughness: 0.35,
    });
    const poleBotMat = new THREE.MeshStandardMaterial({
      color: '#2563eb',
      metalness: 0.4,
      roughness: 0.35,
    });
    const repRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.26, 0.16, 16, 44),
      coreSteelMat
    );
    const repPoleTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.34, 0.72),
      poleTopMat
    );
    repPoleTop.position.set(0, 0.98, 0);
    const repPoleBot = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.34, 0.72),
      poleBotMat
    );
    repPoleBot.position.set(0, -0.98, 0);
    repGroup.add(repRing, repPoleTop, repPoleBot);

    // Armature + Copper Commutator Cylinder
    const repRotor = new THREE.Group();
    const armDrum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 0.6, 0.7, 28).rotateX(Math.PI / 2),
      new THREE.MeshStandardMaterial({
        color: '#64748b',
        metalness: 0.75,
        roughness: 0.3,
      })
    );
    const commCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.36, 20).rotateX(Math.PI / 2),
      shadeRingMat
    );
    commCyl.position.set(0, 0, 0.5);
    repRotor.add(armDrum, commCyl);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const slot = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.14, 0.74),
        exciteCoilMat
      );
      slot.position.set(0.58 * Math.cos(a), 0.58 * Math.sin(a), 0);
      slot.rotation.z = a;
      repRotor.add(slot);
    }
    repGroup.add(repRotor);

    // Carbon brushes tilted at ~20° + copper short-circuit jumper wire!
    const brushMat = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      roughness: 0.75,
      metalness: 0.15,
    });
    const brushAngle = 0.35;
    const brush1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.28, 0.2),
      brushMat
    );
    brush1.position.set(
      0.44 * Math.sin(brushAngle),
      0.44 * Math.cos(brushAngle),
      0.52
    );
    brush1.rotation.z = -brushAngle;
    const brush2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.28, 0.2),
      brushMat
    );
    brush2.position.set(
      -0.44 * Math.sin(brushAngle),
      -0.44 * Math.cos(brushAngle),
      0.52
    );
    brush2.rotation.z = -brushAngle;
    repGroup.add(brush1, brush2);

    const shortJumper = createAnimatedWire(
      repGroup,
      [
        brush1.position.clone().add(new THREE.Vector3(0.08, 0.1, 0.08)),
        new THREE.Vector3(0.72, 0.0, 0.78),
        brush2.position.clone().add(new THREE.Vector3(0.08, -0.1, 0.08)),
      ],
      0.032,
      '#d97706',
      '#fde047',
      5
    );

    let liveSpeed = 0;
    let switchOpenSmooth = 0;
    let wirePhase = 0;

    studio.startLoop((dt, elapsed) => {
      const p = propsRef.current;
      capGroup.visible = p.scenarioId === 'cap-start-run';
      shadedGroup.visible = p.scenarioId === 'shaded-pole';
      repGroup.visible = p.scenarioId === 'repulsion-cycle';

      liveSpeed = THREE.MathUtils.damp(liveSpeed, p.speedPct, 4.5, dt);
      const omega = (liveSpeed / 100) * 6.5;
      wirePhase = (wirePhase + dt * 0.65) % 1;

      if (p.scenarioId === 'cap-start-run') {
        const isClosed = p.switchClosed !== false;
        switchOpenSmooth = THREE.MathUtils.damp(
          switchOpenSmooth,
          isClosed ? 0 : 1,
          8,
          dt
        );
        csPivot.rotation.z = switchOpenSmooth * 0.68;
        c1Mat.emissive.set(isClosed ? '#3b82f6' : '#000000');
        c1Mat.emissiveIntensity = isClosed ? 0.55 : 0;
        c2Mat.emissive.set('#14b8a6');
        c2Mat.emissiveIntensity = 0.45;
        capMotor.coilMat.emissive.set('#f59e0b');
        capMotor.coilMat.emissiveIntensity = 0.4;
        capMotor.spinPart.rotation.x += omega * dt;
        capMainWire.update(wirePhase, true);
        capStartWire.update(wirePhase, isClosed);
      } else if (p.scenarioId === 'shaded-pole') {
        shadedRotor.rotation.z -= omega * dt;
        const sweep = (elapsed * 0.9) % 1;
        fluxSweepBar.position.x = 0.15 + sweep * 1.05;
        exciteCoilMat.emissive.set('#f97316');
        exciteCoilMat.emissiveIntensity = 0.35 + Math.sin(elapsed * 5) * 0.15;
        shadeRingMat.emissive.set('#fbbf24');
        shadeRingMat.emissiveIntensity = 0.45 + Math.cos(elapsed * 5) * 0.2;
      } else {
        repRotor.rotation.z -= omega * dt;
        const flip = Math.sin(elapsed * 2.4) >= 0;
        poleTopMat.emissive.set(flip ? '#ef4444' : '#3b82f6');
        poleTopMat.emissiveIntensity = 0.4;
        poleBotMat.emissive.set(flip ? '#3b82f6' : '#ef4444');
        poleBotMat.emissiveIntensity = 0.4;
        shortJumper.update(wirePhase, liveSpeed > 2, !flip);
      }
    });

    return () => {
      studio.dispose();
      studioRef.current = null;
      rootRef.current = null;
    };
  }, []);

  useEffect(() => {
    studioRef.current?.setArMode(
      ar.isArActive,
      ar.arScale,
      rootRef.current ?? undefined
    );
  }, [ar.isArActive, ar.arScale]);

  if (err) return <WebGLFallbackBox onFallback2D={onFallback2D} />;

  return (
    <Viewer3DShell
      mountRef={mountRef}
      ar={ar}
      isFullscreen={isFullscreen}
      onToggleFullscreen={toggleFullscreen}
      onResetCamera={() => studioRef.current?.resetCamera()}
      heightClass="h-[265px] sm:h-[295px]"
      ariaLabel="Simulasi Litar 3D Proses Permulaan Motor"
      badgeContent={`Mod 3D Interaktif · Langkah ${stepIdx + 1} · Laju ${speedPct}%`}
    />
  );
};

// =============================================================================
// 3. INDUSTRIAL CONTROL PANEL & FLOAT SWITCH WATER PUMP 3D (Topik 2 Mod 2 & 4)
// =============================================================================

export interface ControlPanel3DProps {
  mode: 'dol' | 'float';
  powerOn: boolean;
  coilActive: boolean;
  motorRunning: boolean;
  torTripped?: boolean;
  waterPct?: number;
  lowerTankHasWater?: boolean;
  onFallback2D?: () => void;
}

export const ControlPanel3D: React.FC<ControlPanel3DProps> = ({
  mode,
  powerOn,
  coilActive,
  motorRunning,
  torTripped = false,
  waterPct = 45,
  lowerTankHasWater = true,
  onFallback2D,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const studioRef = useRef<StudioContext | null>(null);
  const rootRef = useRef<THREE.Group | null>(null);
  const [err, setErr] = useState(false);
  const { isFullscreen, toggleFullscreen } = useFullscreenToggle();
  const ar = useArCamera();

  const stateRef = useRef({
    mode,
    powerOn,
    coilActive,
    motorRunning,
    torTripped,
    waterPct,
    lowerTankHasWater,
  });

  useEffect(() => {
    stateRef.current = {
      mode,
      powerOn,
      coilActive,
      motorRunning,
      torTripped,
      waterPct,
      lowerTankHasWater,
    };
  }, [
    mode,
    powerOn,
    coilActive,
    motorRunning,
    torTripped,
    waterPct,
    lowerTankHasWater,
  ]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let studio: StudioContext;
    try {
      studio = createStudioScene(
        container,
        new THREE.Vector3(0.45, 2.55, 6.2),
        new THREE.Vector3(0, 0.05, 0),
        3.2,
        13.0
      );
      studioRef.current = studio;
    } catch {
      setErr(true);
      return;
    }

    const { scene, isSoftwareGl } = studio;
    const root = new THREE.Group();
    rootRef.current = root;
    scene.add(root);

    // =========================================================================
    // MODE A: 3D DOL STARTER PANEL (MCB + Contactor C + TOR + Pilot Lamps + Motor)
    // =========================================================================
    const dolGroup = new THREE.Group();
    root.add(dolGroup);

    const panelPlate = new THREE.Mesh(
      new THREE.BoxGeometry(3.55, 2.35, 0.16),
      new THREE.MeshStandardMaterial({
        color: '#334155',
        metalness: 0.42,
        roughness: 0.55,
      })
    );
    panelPlate.position.set(-1.35, 0.02, -0.52);
    panelPlate.castShadow = !isSoftwareGl;
    dolGroup.add(panelPlate);

    // DIN Rail
    const dinRail = new THREE.Mesh(
      new THREE.BoxGeometry(3.15, 0.16, 0.08),
      new THREE.MeshStandardMaterial({
        color: '#cbd5e1',
        metalness: 0.85,
        roughness: 0.25,
      })
    );
    dinRail.position.set(-1.35, 0.25, -0.4);
    dolGroup.add(dinRail);

    // 1. MCB / Isolator Switch
    const mcbBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.92, 0.52),
      new THREE.MeshStandardMaterial({
        color: '#e2e8f0',
        roughness: 0.45,
        metalness: 0.1,
      })
    );
    mcbBody.position.set(-2.45, 0.25, -0.14);
    dolGroup.add(mcbBody);

    const mcbLeverPivot = new THREE.Group();
    mcbLeverPivot.position.set(-2.45, 0.25, 0.12);
    const mcbLever = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.12, 0.24),
      new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.4 })
    );
    mcbLever.position.set(0, 0, 0.12);
    mcbLeverPivot.add(mcbLever);
    dolGroup.add(mcbLeverPivot);

    // 2. Magnetic Contactor (C) with visible glowing copper solenoid + moving plunger!
    const contactorBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 1.02, 0.68),
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        roughness: 0.45,
        metalness: 0.2,
      })
    );
    contactorBody.position.set(-1.35, 0.25, -0.06);
    dolGroup.add(contactorBody);

    const solenoidCoilMat = new THREE.MeshStandardMaterial({
      color: '#d97706',
      metalness: 0.82,
      roughness: 0.25,
    });
    const solenoidCoil = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.34, 20),
      solenoidCoilMat
    );
    solenoidCoil.position.set(-1.35, 0.36, 0.24);
    dolGroup.add(solenoidCoil);

    // Moving contactor plunger bridge (snaps inward when energized!)
    const contactorPlunger = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.22, 0.22),
      new THREE.MeshStandardMaterial({
        color: '#10b981',
        metalness: 0.3,
        roughness: 0.35,
      })
    );
    contactorPlunger.position.set(-1.35, 0.0, 0.32);
    dolGroup.add(contactorPlunger);

    // 3. Thermal Overload Relay (TOR) mounted below contactor
    const torBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.56, 0.56),
      new THREE.MeshStandardMaterial({
        color: '#0f172a',
        roughness: 0.5,
        metalness: 0.2,
      })
    );
    torBody.position.set(-1.35, -0.58, -0.1);
    dolGroup.add(torBody);

    const torTripFlagMat = new THREE.MeshStandardMaterial({
      color: '#ef4444',
      roughness: 0.35,
    });
    const torTripFlag = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.14, 0.24),
      torTripFlagMat
    );
    torTripFlag.position.set(-1.35, -0.56, 0.18);
    dolGroup.add(torTripFlag);

    // 4. Push Buttons & Pilot Lamps column
    const runLampMat = new THREE.MeshStandardMaterial({
      color: '#10b981',
      roughness: 0.22,
    });
    const tripLampMat = new THREE.MeshStandardMaterial({
      color: '#ef4444',
      roughness: 0.22,
    });
    const runLamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 16, 16),
      runLampMat
    );
    runLamp.position.set(-0.22, 0.68, -0.32);
    const tripLamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 16, 16),
      tripLampMat
    );
    tripLamp.position.set(-0.22, 0.26, -0.32);
    const startBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.16, 18).rotateX(Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.35 })
    );
    startBtn.position.set(-0.22, -0.22, -0.32);
    const stopBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.16, 18).rotateX(Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.35 })
    );
    stopBtn.position.set(-0.22, -0.66, -0.32);
    dolGroup.add(runLamp, tripLamp, startBtn, stopBtn);

    // 5. Industrial 3D Electric Motor connected to DOL panel
    const dolMotor = createMiniMotor3D(!isSoftwareGl);
    dolMotor.group.position.set(1.82, -0.46, 0.15);
    dolGroup.add(dolMotor.group);

    // Power & control 3D cables
    const dolControlWire = createAnimatedWire(
      dolGroup,
      [
        new THREE.Vector3(-2.45, 0.72, -0.14),
        new THREE.Vector3(-1.85, 0.96, -0.05),
        new THREE.Vector3(-1.35, 0.75, -0.05),
      ],
      0.032,
      '#4f46e5',
      '#60a5fa',
      4
    );
    const dolPowerWire = createAnimatedWire(
      dolGroup,
      [
        new THREE.Vector3(-1.35, -0.86, -0.05),
        new THREE.Vector3(0.35, -0.95, 0.18),
        new THREE.Vector3(1.82, 0.28, 0.15),
      ],
      0.042,
      '#0f766e',
      '#34d399',
      6
    );

    // =========================================================================
    // MODE B: 3D AUTOMATIC FLOAT SWITCH 2-TANK WATER PUMP SYSTEM
    // =========================================================================
    const floatGroup = new THREE.Group();
    root.add(floatGroup);

    const glassMat = new THREE.MeshStandardMaterial({
      color: '#e0f2fe',
      transparent: true,
      opacity: 0.28,
      roughness: 0.12,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });
    const tankFrameMat = new THREE.MeshStandardMaterial({
      color: '#475569',
      metalness: 0.55,
      roughness: 0.4,
    });
    const waterMat = new THREE.MeshStandardMaterial({
      color: '#0ea5e9',
      transparent: true,
      opacity: 0.76,
      roughness: 0.15,
      metalness: 0.08,
    });

    // Upper Tank (elevated on steel tower stand on right!)
    const upperTower = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.85, 1.25),
      tankFrameMat
    );
    upperTower.position.set(1.65, -0.78, 0);
    floatGroup.add(upperTower);

    const upperTankGlass = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 1.65, 1.3),
      glassMat
    );
    upperTankGlass.position.set(1.65, 0.48, 0);
    floatGroup.add(upperTankGlass);

    const upperWater = new THREE.Mesh(
      new THREE.BoxGeometry(1.48, 1.5, 1.18),
      waterMat
    );
    upperWater.position.set(1.65, 0.48, 0);
    floatGroup.add(upperWater);

    // Orange Floating Ball + Pivoted Float Switch Arm inside Upper Tank!
    const floatSwitchBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.26, 0.34),
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.45 })
    );
    floatSwitchBox.position.set(1.05, 1.38, 0);
    floatGroup.add(floatSwitchBox);

    const floatBall = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 18, 16),
      new THREE.MeshStandardMaterial({
        color: '#f97316',
        roughness: 0.3,
        metalness: 0.1,
      })
    );
    floatBall.position.set(1.62, 0.4, 0.18);
    floatGroup.add(floatBall);

    // Lower Sump Tank (left bottom)
    const lowerTankGlass = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 1.1, 1.25),
      glassMat
    );
    lowerTankGlass.position.set(-2.25, -0.64, 0);
    floatGroup.add(lowerTankGlass);

    const lowerWater = new THREE.Mesh(
      new THREE.BoxGeometry(1.34, 0.85, 1.14),
      waterMat
    );
    lowerWater.position.set(-2.25, -0.75, 0);
    floatGroup.add(lowerWater);

    // 3D Centrifugal Water Pump in center-bottom
    const pumpMotor = createMiniMotor3D(!isSoftwareGl);
    pumpMotor.group.scale.setScalar(0.82);
    pumpMotor.group.position.set(-0.32, -0.62, 0.15);
    floatGroup.add(pumpMotor.group);

    // 3D Delivery Water Pipe from lower sump -> pump -> top of upper tank (with animated blue flow droplets!)
    const waterPipeFlow = createAnimatedWire(
      floatGroup,
      [
        new THREE.Vector3(-1.55, -0.82, 0.15),
        new THREE.Vector3(-0.32, -0.72, 0.15),
        new THREE.Vector3(0.45, -0.65, 0.15),
        new THREE.Vector3(0.58, 1.48, 0.15),
        new THREE.Vector3(1.52, 1.48, 0.15),
        new THREE.Vector3(1.52, 1.12, 0.15),
      ],
      0.055,
      '#64748b',
      '#38bdf8',
      9
    );

    // Control wire from float switch -> pump
    const floatCtrlWire = createAnimatedWire(
      floatGroup,
      [
        new THREE.Vector3(1.05, 1.38, -0.18),
        new THREE.Vector3(-0.15, 1.22, -0.45),
        new THREE.Vector3(-0.32, -0.05, 0.15),
      ],
      0.028,
      '#d97706',
      '#fbbf24',
      5
    );

    let wirePhase = 0;
    let plungerPos = 0;
    let smoothWaterPct = waterPct;

    studio.startLoop((dt, elapsed) => {
      const s = stateRef.current;
      dolGroup.visible = s.mode === 'dol';
      floatGroup.visible = s.mode === 'float';
      wirePhase = (wirePhase + dt * 0.72) % 1;

      if (s.mode === 'dol') {
        mcbLeverPivot.rotation.x = THREE.MathUtils.damp(
          mcbLeverPivot.rotation.x,
          s.powerOn ? -0.55 : 0.55,
          10,
          dt
        );
        plungerPos = THREE.MathUtils.damp(
          plungerPos,
          s.coilActive ? 1 : 0,
          12,
          dt
        );
        contactorPlunger.position.z = 0.34 - plungerPos * 0.14;
        solenoidCoilMat.emissive.set(s.coilActive ? '#f59e0b' : '#000000');
        solenoidCoilMat.emissiveIntensity = s.coilActive ? 0.8 : 0;

        torTripFlag.position.z = s.torTripped ? 0.32 : 0.16;
        torTripFlagMat.emissive.set(s.torTripped ? '#ef4444' : '#000000');
        torTripFlagMat.emissiveIntensity = s.torTripped ? 0.9 : 0;

        runLampMat.emissive.set(s.motorRunning ? '#10b981' : '#000000');
        runLampMat.emissiveIntensity = s.motorRunning ? 1.1 : 0;
        tripLampMat.emissive.set(s.torTripped ? '#ef4444' : '#000000');
        tripLampMat.emissiveIntensity = s.torTripped ? 1.1 : 0;

        dolMotor.coilMat.emissive.set(s.motorRunning ? '#10b981' : '#000000');
        dolMotor.coilMat.emissiveIntensity = s.motorRunning ? 0.55 : 0;
        if (s.motorRunning) {
          dolMotor.spinPart.rotation.x += 7.5 * dt;
        }

        dolControlWire.update(wirePhase, s.powerOn && s.coilActive);
        dolPowerWire.update(wirePhase, s.motorRunning);
      } else {
        smoothWaterPct = THREE.MathUtils.damp(
          smoothWaterPct,
          s.waterPct ?? 45,
          5,
          dt
        );
        const hRatio = Math.max(0.06, Math.min(1, smoothWaterPct / 100));
        upperWater.scale.y = hRatio;
        const tankBottom = 0.48 - 0.78;
        upperWater.position.y = tankBottom + (1.5 * hRatio) / 2;
        const surfaceY = tankBottom + 1.5 * hRatio;
        floatBall.position.y =
          Math.min(1.18, surfaceY + 0.04) + Math.sin(elapsed * 3.5) * 0.02;

        lowerWater.visible = s.lowerTankHasWater !== false;

        pumpMotor.coilMat.emissive.set(s.motorRunning ? '#38bdf8' : '#000000');
        pumpMotor.coilMat.emissiveIntensity = s.motorRunning ? 0.65 : 0;
        if (s.motorRunning) {
          pumpMotor.spinPart.rotation.x += 8.0 * dt;
        }

        waterPipeFlow.update(wirePhase, s.motorRunning);
        floatCtrlWire.update(wirePhase, s.powerOn && s.coilActive);
      }
    });

    return () => {
      studio.dispose();
      studioRef.current = null;
      rootRef.current = null;
    };
  }, []);

  useEffect(() => {
    studioRef.current?.setArMode(
      ar.isArActive,
      ar.arScale,
      rootRef.current ?? undefined
    );
  }, [ar.isArActive, ar.arScale]);

  if (err) return <WebGLFallbackBox onFallback2D={onFallback2D} />;

  return (
    <Viewer3DShell
      mountRef={mountRef}
      ar={ar}
      isFullscreen={isFullscreen}
      onToggleFullscreen={toggleFullscreen}
      onResetCamera={() => studioRef.current?.resetCamera()}
      heightClass="h-[270px] sm:h-[305px]"
      ariaLabel={
        mode === 'dol'
          ? 'Model 3D Panel Kawalan Pemula DOL'
          : 'Model 3D Sistem Pam Air Automatik Suis Apung'
      }
      badgeContent={
        <>
          {mode === 'dol' ? 'Panel DOL 3D' : 'Tangki & Pam 3D'} ·{' '}
          <span
            className={
              torTripped
                ? 'text-rose-600 dark:text-rose-400'
                : motorRunning
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-slate-500 dark:text-slate-400'
            }
          >
            {torTripped
              ? 'TOR TERPELANTIK'
              : motorRunning
              ? mode === 'dol'
                ? 'MOTOR BERPUSING'
                : 'PAM MENGEPAM AIR'
              : 'BERHENTI'}
          </span>
        </>
      }
    />
  );
};
