import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  Play,
  Pause,
  RotateCcw,
  Layers,
  Eye,
  EyeOff,
  AlertTriangle,
  Maximize2,
  Minimize2,
  Maximize,
  Minimize,
  Camera,
  SwitchCamera,
  ZoomIn,
  ZoomOut,
  X,
} from 'lucide-react';
import { MOTOR_PARTS_HOTSPOTS } from '../data/motorData';
import { useArCamera } from '../hooks/useArCamera';

interface MotorCutaway3DProps {
  selectedId: string;
  onSelect: (id: string) => void;
  onFallback2D?: () => void;
}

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

function createCutawayTubeGeometry(
  innerR: number,
  outerR: number,
  length: number,
  startAngle: number,
  arcAngle: number,
  bevel = 0.014,
  curveSegments = 48
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const endAngle = startAngle + arcAngle;
  shape.absarc(0, 0, outerR, startAngle, endAngle, false);
  shape.lineTo(innerR * Math.cos(endAngle), innerR * Math.sin(endAngle));
  shape.absarc(0, 0, innerR, endAngle, startAngle, true);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: length,
    curveSegments,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  });
  geom.translate(0, 0, -length / 2);
  geom.rotateY(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

function createLaminationTexture(
  baseHex: string,
  stripeHex: string,
  repeatX = 18
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 64);
    for (let x = 0; x < 256; x += 6) {
      ctx.fillStyle = stripeHex;
      ctx.fillRect(x, 0, 2, 64);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(x + 2, 0, 1, 64);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, 2);
  return tex;
}

function createCopperWireTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#b9551e';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 6) {
      const grad = ctx.createLinearGradient(0, y, 0, y + 6);
      grad.addColorStop(0, '#7c320d');
      grad.addColorStop(0.35, '#e88b43');
      grad.addColorStop(0.55, '#f6b16b');
      grad.addColorStop(1, '#7a2e0a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, y, 256, 6);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 5);
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.42)');
    grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.16)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

const PART_NAMES_MAP: Record<string, string> = Object.fromEntries(
  MOTOR_PARTS_HOTSPOTS.map((p) => [p.id, p.name])
);

const DEFAULT_CAM_POS = new THREE.Vector3(3.45, 1.95, 4.35);
const DEFAULT_CAM_TARGET = new THREE.Vector3(0.05, 0.02, 0);
const EXPLODED_CAM_POS = new THREE.Vector3(2.65, 2.75, 8.15);
const EXPLODED_CAM_TARGET = new THREE.Vector3(0.22, 0.18, 0);

export const MotorCutaway3D: React.FC<MotorCutaway3DProps> = ({
  selectedId,
  onSelect,
  onFallback2D,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isSpinning, setIsSpinning] = useState<boolean>(true);
  const [explode, setExplode] = useState<number>(0);
  const [isCutaway, setIsCutaway] = useState<boolean>(true);
  const [hoveredPartId, setHoveredPartId] = useState<string | null>(null);
  const [rpmPct, setRpmPct] = useState<number>(100);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const ar = useArCamera();

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  // Refs synced into the WebGL loop without re-initializing Three.js
  const selectedIdRef = useRef<string>(selectedId);
  const hoveredIdRef = useRef<string | null>(null);
  const isSpinningRef = useRef<boolean>(isSpinning);
  const explodeTargetRef = useRef<number>(explode);
  const isCutawayRef = useRef<boolean>(isCutaway);
  const isArActiveRef = useRef<boolean>(ar.isArActive);
  const arScaleRef = useRef<number>(ar.arScale);
  const onSelectRef = useRef(onSelect);
  const cameraPresetRef = useRef<{
    trigger: number;
    mode: 'default' | 'exploded';
  }>({ trigger: 0, mode: 'default' });

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    isSpinningRef.current = isSpinning;
  }, [isSpinning]);

  useEffect(() => {
    explodeTargetRef.current = explode;
  }, [explode]);

  useEffect(() => {
    isCutawayRef.current = isCutaway;
  }, [isCutaway]);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    isArActiveRef.current = ar.isArActive;
  }, [ar.isArActive]);

  useEffect(() => {
    arScaleRef.current = ar.arScale;
  }, [ar.arScale]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setWebglError('Paparan WebGL 3D tidak tersedia pada pelayar ini.');
      return;
    }

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 260);
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.outline = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.copy(DEFAULT_CAM_POS);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_CAM_TARGET);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 16.0;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.minPolarAngle = 0.22;
    controls.update();

    // Sync scene backdrop with app dark/light theme
    const lightBg = new THREE.Color('#eef2fa');
    const darkBg = new THREE.Color('#0b1324');
    const syncTheme = () => {
      if (isArActiveRef.current) {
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

    // Studio 3-point lighting
    const hemiLight = new THREE.HemisphereLight('#f0f6ff', '#334155', 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff6eb', 2.2);
    keyLight.position.set(5.5, 7.0, 5.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -3.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#7dd3fc', 0.95);
    rimLight.position.set(-5.0, 3.2, -4.5);
    scene.add(rimLight);

    // Subtle studio floor contact shadow
    const shadowTex = createContactShadowTexture();
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const shadowPlaneGeo = new THREE.PlaneGeometry(7.2, 4.4);
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.15, -1.52, 0);
    scene.add(shadowPlane);

    // Procedural PBR textures
    const maxAniso = isSoftwareGl
      ? 1
      : Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const statorLamTex = createLaminationTexture('#475569', '#1e293b', 16);
    statorLamTex.anisotropy = maxAniso;
    const rotorLamTex = createLaminationTexture('#64748b', '#334155', 14);
    rotorLamTex.anisotropy = maxAniso;
    const copperTex = createCopperWireTexture();
    copperTex.anisotropy = maxAniso;

    // Registry of materials per partId for smooth interactive selection/hover highlighting
    const partMaterials: Record<string, THREE.MeshStandardMaterial[]> = {
      kuk: [],
      'kotak-punca': [],
      pemegun: [],
      pemutar: [],
      aci: [],
      'galas-bebola': [],
      'suis-empar': [],
      kipas: [],
    };
    const clickableMeshes: THREE.Mesh[] = [];

    const registerMat = (
      partId: string,
      params: THREE.MeshStandardMaterialParameters
    ) => {
      const mat = new THREE.MeshStandardMaterial(params);
      partMaterials[partId]?.push(mat);
      return mat;
    };

    const tagPart = (obj: THREE.Object3D, partId: string) => {
      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const m = child as THREE.Mesh;
          m.userData.partId = partId;
          m.castShadow = !isSoftwareGl;
          m.receiveShadow = !isSoftwareGl;
          clickableMeshes.push(m);
        }
      });
    };

    // Root motor assembly
    const motorRoot = new THREE.Group();
    scene.add(motorRoot);

    // Shared cutaway angular window (front-upper quadrant facing viewer)
    // With createCutawayTubeGeometry: a=0.5π is Top (+Y), a=π is Front (+Z), a=1.5π is Bottom (-Y)
    const CUT_START = 1.15 * Math.PI;
    const CUT_ARC = 1.48 * Math.PI; // Intact 266° shell; cutaway gap is 0.63π..1.15π (~94°)
    const PATCH_START = 0.63 * Math.PI;
    const PATCH_ARC = 0.52 * Math.PI;

    // =========================================================================
    // 1. KUK & PENUTUP (Yoke / Frame + Cooling Fins + Feet + End Covers)
    // =========================================================================
    const kukBodyGroup = new THREE.Group();
    const kukFrontCoverGroup = new THREE.Group();
    const kukRearCowlGroup = new THREE.Group();
    const kukCutawayPatchGroup = new THREE.Group();
    motorRoot.add(kukBodyGroup, kukFrontCoverGroup, kukRearCowlGroup);
    kukBodyGroup.add(kukCutawayPatchGroup);

    const yokeBlueMat = registerMat('kuk', {
      color: '#294978',
      metalness: 0.36,
      roughness: 0.46,
    });
    const yokeCutEdgeMat = registerMat('kuk', {
      color: '#5a78a4',
      metalness: 0.52,
      roughness: 0.38,
    });
    const yokeDarkMat = registerMat('kuk', {
      color: '#1e3252',
      metalness: 0.42,
      roughness: 0.52,
    });
    const nameplateMat = registerMat('kuk', {
      color: '#cbd5e1',
      metalness: 0.78,
      roughness: 0.28,
    });

    // Main outer cast-iron cutaway shell
    const mainShellGeo = createCutawayTubeGeometry(
      1.16,
      1.29,
      2.18,
      CUT_START,
      CUT_ARC,
      0.014,
      52
    );
    const mainShell = new THREE.Mesh(mainShellGeo, yokeBlueMat);
    kukBodyGroup.add(mainShell);

    // Longitudinal cooling fins around intact circumference
    const finGeo = new THREE.BoxGeometry(2.04, 0.042, 0.17);
    const totalFinSlots = 28;
    for (let i = 0; i < totalFinSlots; i++) {
      const a = (i / totalFinSlots) * Math.PI * 2;
      // Skip bottom mounting feet region (around 1.5π) and terminal box top (around 0.5π)
      const nearBottom = Math.abs(a - 1.5 * Math.PI) < 0.24 * Math.PI;
      const nearTop = Math.abs(a - 0.5 * Math.PI) < 0.16 * Math.PI;
      if (nearBottom || nearTop) continue;

      const isInCutaway = a > PATCH_START - 0.03 && a < PATCH_START + PATCH_ARC + 0.03;
      const fin = new THREE.Mesh(finGeo, yokeBlueMat);
      const rFin = 1.35;
      fin.position.set(0, rFin * Math.sin(a), -rFin * Math.cos(a));
      fin.rotation.x = a;
      if (isInCutaway) {
        kukCutawayPatchGroup.add(fin);
      } else {
        kukBodyGroup.add(fin);
      }
    }

    // Matching cutaway patch (shown when user toggles "Tutup Penuh")
    const patchShellGeo = createCutawayTubeGeometry(
      1.16,
      1.29,
      2.18,
      PATCH_START,
      PATCH_ARC,
      0.012,
      28
    );
    const patchShell = new THREE.Mesh(patchShellGeo, yokeBlueMat);
    kukCutawayPatchGroup.add(patchShell);

    // Nameplate on lower front side
    const plateMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.26, 0.025),
      nameplateMat
    );
    plateMesh.position.set(0.02, -0.78, 1.14);
    plateMesh.rotation.x = 0.62;
    kukBodyGroup.add(plateMesh);

    // Heavy cast-iron mounting base & feet resting on floor y = -1.52
    const footLegGeo = new THREE.BoxGeometry(1.72, 0.36, 0.24);
    const footPadGeo = new THREE.BoxGeometry(1.88, 0.11, 0.44);
    const boltHoleGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.125, 16);

    [-0.78, 0.78].forEach((zSide) => {
      const leg = new THREE.Mesh(footLegGeo, yokeDarkMat);
      leg.position.set(0, -1.24, zSide * 0.78);
      kukBodyGroup.add(leg);

      const pad = new THREE.Mesh(footPadGeo, yokeBlueMat);
      pad.position.set(0, -1.465, zSide * 1.04);
      kukBodyGroup.add(pad);

      [-0.68, 0.68].forEach((xBolt) => {
        const hole = new THREE.Mesh(boltHoleGeo, yokeDarkMat);
        hole.position.set(xBolt, -1.46, zSide * 1.1);
        kukBodyGroup.add(hole);
      });
    });

    // Front End-Shield (cutaway circular bell with bearing boss & 4 tie bolts)
    kukFrontCoverGroup.position.set(1.16, 0, 0);
    const frontRimGeo = createCutawayTubeGeometry(
      0.44,
      1.31,
      0.16,
      CUT_START,
      CUT_ARC,
      0.015,
      48
    );
    const frontRim = new THREE.Mesh(frontRimGeo, yokeBlueMat);
    kukFrontCoverGroup.add(frontRim);

    const frontPatchRimGeo = createCutawayTubeGeometry(
      0.44,
      1.31,
      0.16,
      PATCH_START,
      PATCH_ARC,
      0.012,
      24
    );
    const frontPatchRim = new THREE.Mesh(frontPatchRimGeo, yokeBlueMat);
    kukFrontCoverGroup.add(frontPatchRim);

    // Front bearing housing boss (intact lower/back arc so front bearing is clearly visible)
    const frontBossGeo = createCutawayTubeGeometry(
      0.44,
      0.58,
      0.26,
      CUT_START,
      CUT_ARC,
      0.01,
      36
    );
    const frontBoss = new THREE.Mesh(frontBossGeo, yokeCutEdgeMat);
    frontBoss.position.set(0.08, 0, 0);
    kukFrontCoverGroup.add(frontBoss);

    // Front cover tie bolts
    const boltGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.14, 6);
    boltGeo.rotateZ(Math.PI / 2);
    [0.25 * Math.PI, 1.25 * Math.PI, 1.75 * Math.PI].forEach((a) => {
      const bolt = new THREE.Mesh(boltGeo, nameplateMat);
      bolt.position.set(0.11, 1.16 * Math.sin(a), -1.16 * Math.cos(a));
      kukFrontCoverGroup.add(bolt);
    });

    // Rear End-Shield & Vented Fan Cowl
    kukRearCowlGroup.position.set(-1.46, 0, 0);
    const rearCowlBodyGeo = createCutawayTubeGeometry(
      1.12,
      1.26,
      0.72,
      CUT_START,
      CUT_ARC,
      0.012,
      44
    );
    const rearCowlBody = new THREE.Mesh(rearCowlBodyGeo, yokeDarkMat);
    kukRearCowlGroup.add(rearCowlBody);

    const rearCowlPatchGeo = createCutawayTubeGeometry(
      1.12,
      1.26,
      0.72,
      PATCH_START,
      PATCH_ARC,
      0.01,
      24
    );
    const rearCowlPatch = new THREE.Mesh(rearCowlPatchGeo, yokeDarkMat);
    kukRearCowlGroup.add(rearCowlPatch);

    // Rear end vent grille disc
    const rearBackPlateGeo = createCutawayTubeGeometry(
      0.28,
      1.24,
      0.08,
      CUT_START,
      CUT_ARC,
      0.01,
      44
    );
    const rearBackPlate = new THREE.Mesh(rearBackPlateGeo, yokeBlueMat);
    rearBackPlate.position.set(-0.36, 0, 0);
    kukRearCowlGroup.add(rearBackPlate);

    const rearBackPatchGeo = createCutawayTubeGeometry(
      0.28,
      1.24,
      0.08,
      PATCH_START,
      PATCH_ARC,
      0.01,
      24
    );
    const rearBackPatch = new THREE.Mesh(rearBackPatchGeo, yokeBlueMat);
    rearBackPatch.position.set(-0.36, 0, 0);
    kukRearCowlGroup.add(rearBackPatch);

    tagPart(kukBodyGroup, 'kuk');
    tagPart(kukFrontCoverGroup, 'kuk');
    tagPart(kukRearCowlGroup, 'kuk');

    // =========================================================================
    // 2. KOTAK PUNCA (Top Terminal Box with Ceramic Block & Brass Studs)
    // =========================================================================
    const kotakGroup = new THREE.Group();
    kotakGroup.position.set(0.05, 1.46, -0.02);
    motorRoot.add(kotakGroup);

    const boxBodyMat = registerMat('kotak-punca', {
      color: '#233f69',
      metalness: 0.42,
      roughness: 0.44,
    });
    const boxLidMat = registerMat('kotak-punca', {
      color: '#34588c',
      metalness: 0.4,
      roughness: 0.42,
    });
    const ceramicMat = registerMat('kotak-punca', {
      color: '#ece6d4',
      metalness: 0.04,
      roughness: 0.62,
    });
    const brassMat = registerMat('kotak-punca', {
      color: '#e0a52c',
      metalness: 0.88,
      roughness: 0.22,
    });
    const glandMat = registerMat('kotak-punca', {
      color: '#1e293b',
      metalness: 0.15,
      roughness: 0.72,
    });

    // Neck pedestal connecting box to yoke
    const pedestal = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.22, 0.56),
      boxBodyMat
    );
    pedestal.position.set(0, -0.14, 0);
    kotakGroup.add(pedestal);

    // Base floor & 4 walls (front wall slightly lower so terminals show clearly)
    const boxFloor = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.08, 0.72),
      boxBodyMat
    );
    boxFloor.position.set(0, -0.02, 0);
    kotakGroup.add(boxFloor);

    const wallBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.34, 0.07),
      boxBodyMat
    );
    wallBack.position.set(0, 0.16, -0.325);
    kotakGroup.add(wallBack);

    const wallFront = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.18, 0.07),
      boxBodyMat
    );
    wallFront.position.set(0, 0.08, 0.325);
    kotakGroup.add(wallFront);

    [-0.385, 0.385].forEach((xWall) => {
      const sideW = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.34, 0.68),
        boxBodyMat
      );
      sideW.position.set(xWall, 0.16, 0);
      kotakGroup.add(sideW);
    });

    // Angled hinged-open inspection lid on back edge
    const lid = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.05, 0.72),
      boxLidMat
    );
    lid.position.set(0, 0.48, -0.44);
    lid.rotation.x = -0.68;
    kotakGroup.add(lid);

    // Insulated terminal block inside
    const termBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.12, 0.44),
      ceramicMat
    );
    termBlock.position.set(0, 0.08, 0);
    kotakGroup.add(termBlock);

    // 4 Brass terminal studs + hex nuts + copper jumper bars
    const studGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.14, 16);
    const nutGeo = new THREE.CylinderGeometry(0.058, 0.058, 0.045, 6);
    [
      [-0.14, -0.1],
      [0.14, -0.1],
      [-0.14, 0.1],
      [0.14, 0.1],
    ].forEach(([sx, sz]) => {
      const stud = new THREE.Mesh(studGeo, brassMat);
      stud.position.set(sx, 0.18, sz);
      kotakGroup.add(stud);

      const nut = new THREE.Mesh(nutGeo, brassMat);
      nut.position.set(sx, 0.19, sz);
      kotakGroup.add(nut);
    });

    // Brass jumper strip linking two terminals
    const jumper = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.018, 0.05),
      brassMat
    );
    jumper.position.set(0, 0.155, -0.1);
    kotakGroup.add(jumper);

    // Cable entry gland on side of box
    const gland = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.1, 0.18, 12),
      glandMat
    );
    gland.rotation.z = Math.PI / 2;
    gland.position.set(-0.48, 0.15, 0);
    kotakGroup.add(gland);

    tagPart(kotakGroup, 'kotak-punca');

    // =========================================================================
    // 3. PEMEGUN (Stator: Laminated Silicon-Steel Core + Copper Windings)
    // =========================================================================
    const pemegunGroup = new THREE.Group();
    motorRoot.add(pemegunGroup);

    const statorCoreMat = registerMat('pemegun', {
      color: '#64748b',
      map: statorLamTex,
      metalness: 0.72,
      roughness: 0.36,
    });
    const mainCopperMat = registerMat('pemegun', {
      color: '#cf6427',
      map: copperTex,
      metalness: 0.84,
      roughness: 0.25,
    });
    const startCopperMat = registerMat('pemegun', {
      color: '#e5923c',
      map: copperTex,
      metalness: 0.84,
      roughness: 0.23,
    });

    // Cutaway laminated stator iron core (matches cutaway opening so rotor is exposed!)
    const statorCoreGeo = createCutawayTubeGeometry(
      0.79,
      1.14,
      1.44,
      CUT_START,
      CUT_ARC,
      0.01,
      48
    );
    const statorCore = new THREE.Mesh(statorCoreGeo, statorCoreMat);
    pemegunGroup.add(statorCore);

    // Inner stator teeth & copper slot wedges along the intact bore
    const slotCount = 24;
    const toothGeo = new THREE.BoxGeometry(1.42, 0.055, 0.085);
    const slotCopperGeo = new THREE.BoxGeometry(1.48, 0.052, 0.075);
    for (let i = 0; i < slotCount; i++) {
      const a = (i / slotCount) * Math.PI * 2;
      if (a > PATCH_START + 0.02 && a < PATCH_START + PATCH_ARC - 0.02) continue;

      const tooth = new THREE.Mesh(toothGeo, statorCoreMat);
      const rT = 0.81;
      tooth.position.set(0, rT * Math.sin(a), -rT * Math.cos(a));
      tooth.rotation.x = a;
      pemegunGroup.add(tooth);

      const aMid = a + Math.PI / slotCount;
      if (aMid > PATCH_START + 0.02 && aMid < PATCH_START + PATCH_ARC - 0.02)
        continue;
      const bar = new THREE.Mesh(
        slotCopperGeo,
        i % 2 === 0 ? mainCopperMat : startCopperMat
      );
      const rC = 0.88;
      bar.position.set(0, rC * Math.sin(aMid), -rC * Math.cos(aMid));
      bar.rotation.x = aMid;
      pemegunGroup.add(bar);
    }

    // Lush bundled copper end-windings (Belitan Utama outer & Belitan Pemula inner) at front & rear
    const outerEndTurnGeo = new THREE.TorusGeometry(
      0.99,
      0.11,
      16,
      44,
      CUT_ARC
    );
    const innerEndTurnGeo = new THREE.TorusGeometry(
      0.86,
      0.072,
      14,
      40,
      CUT_ARC
    );

    [-0.78, 0.78].forEach((xEnd) => {
      const mainCoilRing = new THREE.Mesh(outerEndTurnGeo, mainCopperMat);
      mainCoilRing.rotation.y = Math.PI / 2;
      mainCoilRing.rotation.x = 0;
      // Align Torus arc (in local XY) with CUT_START via rotation.z before rotateY
      mainCoilRing.rotation.set(0, Math.PI / 2, 0);
      mainCoilRing.rotateZ(CUT_START);
      mainCoilRing.position.set(xEnd, 0, 0);
      pemegunGroup.add(mainCoilRing);

      const startCoilRing = new THREE.Mesh(innerEndTurnGeo, startCopperMat);
      startCoilRing.rotation.set(0, Math.PI / 2, 0);
      startCoilRing.rotateZ(CUT_START);
      startCoilRing.position.set(xEnd * 0.96, 0, 0);
      pemegunGroup.add(startCoilRing);

      // Decorative copper coil bundle wraps along the cutaway ring
      const wrapGeo = new THREE.TorusGeometry(0.118, 0.018, 8, 16);
      for (let w = 0; w < 12; w++) {
        const wa = CUT_START + ((w + 0.5) / 12) * CUT_ARC;
        const wrap = new THREE.Mesh(wrapGeo, startCopperMat);
        wrap.position.set(xEnd, 0.99 * Math.sin(wa), -0.99 * Math.cos(wa));
        wrap.lookAt(
          xEnd,
          0.99 * Math.sin(wa + 0.06),
          -0.99 * Math.cos(wa + 0.06)
        );
        pemegunGroup.add(wrap);
      }
    });

    tagPart(pemegunGroup, 'pemegun');

    // =========================================================================
    // 4. PEMUTAR (Squirrel-Cage Rotor — Spins!)
    // =========================================================================
    const pemutarGroup = new THREE.Group();
    const pemutarSpinGroup = new THREE.Group();
    pemutarGroup.add(pemutarSpinGroup);
    motorRoot.add(pemutarGroup);

    const rotorSteelMat = registerMat('pemutar', {
      color: '#7c8ca1',
      map: rotorLamTex,
      metalness: 0.78,
      roughness: 0.3,
    });
    const cageBarMat = registerMat('pemutar', {
      color: '#d97b34',
      metalness: 0.88,
      roughness: 0.22,
    });
    const endRingMat = registerMat('pemutar', {
      color: '#cbd5e1',
      metalness: 0.86,
      roughness: 0.24,
    });

    // Laminated rotor cylinder
    const rotorCoreGeo = new THREE.CylinderGeometry(0.67, 0.67, 1.3, 40);
    rotorCoreGeo.rotateZ(Math.PI / 2);
    const rotorCore = new THREE.Mesh(rotorCoreGeo, rotorSteelMat);
    pemutarSpinGroup.add(rotorCore);

    // 18 Skewed Squirrel-Cage Copper/Aluminum Conductor Bars
    const barCount = 18;
    const cageBarGeo = new THREE.CylinderGeometry(0.036, 0.036, 1.38, 10);
    cageBarGeo.rotateZ(Math.PI / 2);
    for (let i = 0; i < barCount; i++) {
      const a = (i / barCount) * Math.PI * 2;
      const barHolder = new THREE.Group();
      barHolder.rotation.x = a;
      const bar = new THREE.Mesh(cageBarGeo, cageBarMat);
      bar.position.set(0, 0.665, 0);
      bar.rotation.y = 0.12; // Classic squirrel-cage skew!
      barHolder.add(bar);
      pemutarSpinGroup.add(barHolder);
    }

    // Front & rear shorting end-rings + integral cast-aluminum balancing fins
    const endRingGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.085, 36);
    endRingGeo.rotateZ(Math.PI / 2);
    const miniFinGeo = new THREE.BoxGeometry(0.09, 0.16, 0.032);
    [-0.69, 0.69].forEach((xSide) => {
      const ring = new THREE.Mesh(endRingGeo, endRingMat);
      ring.position.set(xSide, 0, 0);
      pemutarSpinGroup.add(ring);

      for (let f = 0; f < 10; f++) {
        const fa = (f / 10) * Math.PI * 2;
        const fin = new THREE.Mesh(miniFinGeo, endRingMat);
        fin.position.set(
          xSide + (xSide > 0 ? 0.07 : -0.07),
          0.52 * Math.sin(fa),
          0.52 * Math.cos(fa)
        );
        fin.rotation.x = -fa;
        pemutarSpinGroup.add(fin);
      }
    });

    tagPart(pemutarGroup, 'pemutar');

    // =========================================================================
    // 5. ACI (Precision Machined Steel Drive Shaft — Spins!)
    // =========================================================================
    const aciGroup = new THREE.Group();
    const aciSpinGroup = new THREE.Group();
    aciGroup.add(aciSpinGroup);
    motorRoot.add(aciGroup);

    const shaftSteelMat = registerMat('aci', {
      color: '#dce4ef',
      metalness: 0.92,
      roughness: 0.2,
    });
    const keywayMat = registerMat('aci', {
      color: '#334155',
      metalness: 0.65,
      roughness: 0.42,
    });

    // Main central shaft journal
    const mainShaftGeo = new THREE.CylinderGeometry(0.19, 0.19, 3.05, 28);
    mainShaftGeo.rotateZ(Math.PI / 2);
    const mainShaft = new THREE.Mesh(mainShaftGeo, shaftSteelMat);
    mainShaft.position.set(-0.08, 0, 0);
    aciSpinGroup.add(mainShaft);

    // Front output drive extension (slightly stepped down)
    const driveExtGeo = new THREE.CylinderGeometry(0.155, 0.155, 1.05, 28);
    driveExtGeo.rotateZ(Math.PI / 2);
    const driveExt = new THREE.Mesh(driveExtGeo, shaftSteelMat);
    driveExt.position.set(1.88, 0, 0);
    aciSpinGroup.add(driveExt);

    // Chamfered tip cap
    const tipGeo = new THREE.CylinderGeometry(0.135, 0.155, 0.06, 28);
    tipGeo.rotateZ(Math.PI / 2);
    const tip = new THREE.Mesh(tipGeo, shaftSteelMat);
    tip.position.set(2.43, 0, 0);
    aciSpinGroup.add(tip);

    // Milled keyway & feather key on output shaft (makes rotation immediately visible!)
    const keyway = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.045, 0.06),
      keywayMat
    );
    keyway.position.set(1.98, 0.15, 0);
    aciSpinGroup.add(keyway);

    tagPart(aciGroup, 'aci');

    // =========================================================================
    // 6. GALAS BEBOLA (Front & Rear Precision Ball Bearings)
    // =========================================================================
    const frontBearingGroup = new THREE.Group();
    const rearBearingGroup = new THREE.Group();
    frontBearingGroup.position.set(1.16, 0, 0);
    rearBearingGroup.position.set(-1.16, 0, 0);
    motorRoot.add(frontBearingGroup, rearBearingGroup);

    const bearingRaceMat = registerMat('galas-bebola', {
      color: '#94a3b8',
      metalness: 0.88,
      roughness: 0.22,
    });
    const bearingBallMat = registerMat('galas-bebola', {
      color: '#f8fafc',
      metalness: 0.96,
      roughness: 0.08,
    });
    const bearingCageMat = registerMat('galas-bebola', {
      color: '#d49a2a',
      metalness: 0.82,
      roughness: 0.28,
    });

    const bearingBallOrbits: THREE.Group[] = [];

    const buildBearing = (targetGroup: THREE.Group) => {
      const outerRaceGeo = createCutawayTubeGeometry(
        0.37,
        0.44,
        0.19,
        0,
        Math.PI * 2 - 0.001,
        0.008,
        36
      );
      const outerRace = new THREE.Mesh(outerRaceGeo, bearingRaceMat);
      targetGroup.add(outerRace);

      const innerRaceGeo = createCutawayTubeGeometry(
        0.195,
        0.255,
        0.19,
        0,
        Math.PI * 2 - 0.001,
        0.008,
        32
      );
      const innerRace = new THREE.Mesh(innerRaceGeo, bearingRaceMat);
      targetGroup.add(innerRace);

      const ballOrbit = new THREE.Group();
      const ballGeo = new THREE.SphereGeometry(0.056, 16, 14);
      const ballCount = 10;
      for (let b = 0; b < ballCount; b++) {
        const ba = (b / ballCount) * Math.PI * 2;
        const ball = new THREE.Mesh(ballGeo, bearingBallMat);
        ball.position.set(0, 0.312 * Math.sin(ba), 0.312 * Math.cos(ba));
        ballOrbit.add(ball);
      }

      const cageRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.312, 0.014, 8, 28),
        bearingCageMat
      );
      cageRing.rotation.y = Math.PI / 2;
      cageRing.position.set(0.045, 0, 0);
      ballOrbit.add(cageRing);

      targetGroup.add(ballOrbit);
      bearingBallOrbits.push(ballOrbit);
    };

    buildBearing(frontBearingGroup);
    buildBearing(rearBearingGroup);

    tagPart(frontBearingGroup, 'galas-bebola');
    tagPart(rearBearingGroup, 'galas-bebola');

    // =========================================================================
    // 7. SUIS EMPAR (Centrifugal Switch: Expanding Flyweights + Contact Plate)
    // =========================================================================
    const suisEmparGroup = new THREE.Group();
    suisEmparGroup.position.set(-0.92, 0, 0);
    motorRoot.add(suisEmparGroup);

    const suisSpinGroup = new THREE.Group();
    suisEmparGroup.add(suisSpinGroup);

    const switchBrassMat = registerMat('suis-empar', {
      color: '#eab308',
      metalness: 0.82,
      roughness: 0.25,
    });
    const switchCollarMat = registerMat('suis-empar', {
      color: '#9a3412',
      metalness: 0.12,
      roughness: 0.52,
    });
    const switchPlateMat = registerMat('suis-empar', {
      color: '#334155',
      metalness: 0.28,
      roughness: 0.58,
    });
    const contactSilverMat = registerMat('suis-empar', {
      color: '#e2e8f0',
      metalness: 0.92,
      roughness: 0.16,
    });

    // Rotating shaft hub
    const govHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.12, 24).rotateZ(Math.PI / 2),
      switchPlateMat
    );
    govHub.position.set(0.06, 0, 0);
    suisSpinGroup.add(govHub);

    // Sliding insulated actuator collar (slides along X when RPM > 75%)
    const slidingSpool = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.11, 24).rotateZ(Math.PI / 2),
      switchCollarMat
    );
    slidingSpool.position.set(-0.06, 0, 0);
    suisSpinGroup.add(slidingSpool);

    // Two brass centrifugal flyweights that physically expand radially with speed!
    const flyweightTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.18, 0.22),
      switchBrassMat
    );
    flyweightTop.position.set(0.06, 0.36, 0);
    suisSpinGroup.add(flyweightTop);

    const flyweightBottom = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.18, 0.22),
      switchBrassMat
    );
    flyweightBottom.position.set(0.06, -0.36, 0);
    suisSpinGroup.add(flyweightBottom);

    // Connecting spring rods
    const springRodGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.72, 10);
    [-0.12, 0.12].forEach((zOff) => {
      const rod = new THREE.Mesh(springRodGeo, contactSilverMat);
      rod.position.set(0.06, 0, zOff);
      suisSpinGroup.add(rod);
    });

    // Stationary contact switch bracket on front-lower edge (clearly visible in cutaway!)
    const stationaryBracket = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.34, 0.26),
      switchPlateMat
    );
    stationaryBracket.position.set(-0.14, 0.44, 0.34);
    stationaryBracket.rotation.x = 0.65;
    suisEmparGroup.add(stationaryBracket);

    const contactArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.04, 0.16),
      switchBrassMat
    );
    contactArm.position.set(-0.08, 0.36, 0.26);
    suisEmparGroup.add(contactArm);

    const contactTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.038, 12, 12),
      contactSilverMat
    );
    contactTip.position.set(-0.03, 0.36, 0.22);
    suisEmparGroup.add(contactTip);

    tagPart(suisEmparGroup, 'suis-empar');

    // =========================================================================
    // 8. KIPAS PENYEJUK (Rear Radial Cooling Fan — Spins!)
    // =========================================================================
    const kipasGroup = new THREE.Group();
    kipasGroup.position.set(-1.46, 0, 0);
    const kipasSpinGroup = new THREE.Group();
    kipasGroup.add(kipasSpinGroup);
    motorRoot.add(kipasGroup);

    const fanHubMat = registerMat('kipas', {
      color: '#334155',
      metalness: 0.32,
      roughness: 0.45,
    });
    const fanBladeMat = registerMat('kipas', {
      color: '#64748b',
      metalness: 0.45,
      roughness: 0.38,
    });

    const fanBackplate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 0.055, 36).rotateZ(Math.PI / 2),
      fanHubMat
    );
    fanBackplate.position.set(0.09, 0, 0);
    kipasSpinGroup.add(fanBackplate);

    const fanCenterHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.34, 0.28, 24).rotateZ(Math.PI / 2),
      fanHubMat
    );
    kipasSpinGroup.add(fanCenterHub);

    const bladeGeo = new THREE.BoxGeometry(0.24, 0.58, 0.042);
    const bladeCount = 9;
    for (let i = 0; i < bladeCount; i++) {
      const a = (i / bladeCount) * Math.PI * 2;
      const bladeHolder = new THREE.Group();
      bladeHolder.rotation.x = a;
      const blade = new THREE.Mesh(bladeGeo, fanBladeMat);
      blade.position.set(-0.02, 0.62, 0);
      blade.rotation.y = 0.22; // Angled aerodynamic sweep
      bladeHolder.add(blade);
      kipasSpinGroup.add(bladeHolder);
    }

    tagPart(kipasGroup, 'kipas');

    // =========================================================================
    // EXPLODED VIEW DASHED ASSEMBLY GUIDE LINES
    // =========================================================================
    const guideLineMat = new THREE.LineDashedMaterial({
      color: '#6366f1',
      dashSize: 0.16,
      gapSize: 0.1,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    const axialGuideGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-4.65, 0, 0),
      new THREE.Vector3(5.05, 0, 0),
    ]);
    const axialGuideLine = new THREE.Line(axialGuideGeo, guideLineMat);
    axialGuideLine.computeLineDistances();
    axialGuideLine.visible = false;
    motorRoot.add(axialGuideLine);

    const verticalGuideGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.63, 1.25, -0.02),
      new THREE.Vector3(-0.63, 2.38, -0.02),
    ]);
    const verticalGuideLine = new THREE.Line(verticalGuideGeo, guideLineMat);
    verticalGuideLine.computeLineDistances();
    verticalGuideLine.visible = false;
    motorRoot.add(verticalGuideLine);

    // =========================================================================
    // INTERACTION: Raycasting (Click vs Orbit Drag + Hover Highlight)
    // =========================================================================
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownX = 0;
    let pointerDownY = 0;

    const getHitPartId = (clientX: number, clientY: number): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      for (const hit of hits) {
        if (!hit.object.visible) continue;
        // Skip hidden cutaway patch meshes
        let p: THREE.Object3D | null = hit.object;
        let visibleChain = true;
        while (p) {
          if (!p.visible) {
            visibleChain = false;
            break;
          }
          p = p.parent;
        }
        if (!visibleChain) continue;
        const pid = hit.object.userData.partId as string | undefined;
        if (pid) return pid;
      }
      return null;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownX;
      const dy = e.clientY - pointerDownY;
      if (dx * dx + dy * dy < 36) {
        const hitId = getHitPartId(e.clientX, e.clientY);
        if (hitId) {
          onSelectRef.current(hitId);
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.buttons !== 0) {
        if (hoveredIdRef.current !== null) {
          hoveredIdRef.current = null;
          setHoveredPartId(null);
        }
        return;
      }
      const hitId = getHitPartId(e.clientX, e.clientY);
      if (hitId !== hoveredIdRef.current) {
        hoveredIdRef.current = hitId;
        setHoveredPartId(hitId);
        renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
      }
    };

    const handlePointerLeave = () => {
      hoveredIdRef.current = null;
      setHoveredPartId(null);
      renderer.domElement.style.cursor = 'grab';
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

    // Smooth camera preset glide (immediately cancelled on user drag/zoom)
    let isGlidingCamera = false;
    let lastPresetTrigger = cameraPresetRef.current.trigger;
    let targetCamPos = DEFAULT_CAM_POS;
    let targetCamLook = DEFAULT_CAM_TARGET;
    const cancelCameraGlide = () => {
      isGlidingCamera = false;
    };
    controls.addEventListener('start', cancelCameraGlide);

    // ResizeObserver for crisp layout transitions
    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(container);

    // Context loss resilience
    let contextLost = false;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const handleContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored
    );

    // Software WebGL GPU pacing helper
    const glCtx = renderer.getContext();
    let disposed = false;
    let rafId = 0;
    let timeoutId = 0;

    const scheduleNextFrame = (fn: FrameRequestCallback) => {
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

    // Pre-allocated animation state & reusable colors (Zero GC in loop)
    let prevTime = performance.now();
    let currentExplode = 0;
    let currentScale = 1;
    let lastArActive = false;
    let currentRpm = isSpinningRef.current ? 1 : 0;
    let lastReportedRpm = 100;
    const selectEmissiveColor = new THREE.Color('#38bdf8');
    const hoverEmissiveColor = new THREE.Color('#818cf8');
    const zeroEmissiveColor = new THREE.Color('#000000');

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      if (!contextLost) {
        // 0. AR transparency & model scale sync
        const arNow = isArActiveRef.current;
        if (arNow !== lastArActive) {
          lastArActive = arNow;
          syncTheme();
          shadowPlaneMat.opacity = arNow ? 0.45 : 0.72;
        }
        const targetScale = arNow ? arScaleRef.current : 1;
        currentScale = THREE.MathUtils.damp(currentScale, targetScale, 8, dt);
        motorRoot.scale.setScalar(currentScale);

        // 1. Cutaway toggle visibility
        const showPatch = !isCutawayRef.current;
        kukCutawayPatchGroup.visible = showPatch;
        frontPatchRim.visible = showPatch;
        rearCowlPatch.visible = showPatch;
        rearBackPatch.visible = showPatch;

        // 2. Smoothly damped Full Exploded View ("Pecah-Pecah")
        currentExplode = THREE.MathUtils.damp(
          currentExplode,
          explodeTargetRef.current,
          5.8,
          dt
        );
        // Every sub-assembly separates cleanly with zero overlap along X and +Y
        kukRearCowlGroup.position.x = -1.46 - currentExplode * 2.79;
        kipasGroup.position.x = -1.46 - currentExplode * 1.89;
        rearBearingGroup.position.x = -1.16 - currentExplode * 1.52;
        suisEmparGroup.position.x = -0.92 - currentExplode * 1.1;
        kukBodyGroup.position.x = -currentExplode * 0.68;
        kukCutawayPatchGroup.position.set(
          0,
          currentExplode * 0.36,
          currentExplode * 0.78
        );
        kotakGroup.position.x = 0.05 - currentExplode * 0.68;
        kotakGroup.position.y = 1.46 + currentExplode * 0.92;
        lid.position.y = 0.48 + currentExplode * 0.34;
        pemegunGroup.position.x = currentExplode * 1.42;
        pemutarGroup.position.x = currentExplode * 3.18;
        aciGroup.position.x = currentExplode * 1.82;
        frontBearingGroup.position.x = 1.16 + currentExplode * 3.1;
        kukFrontCoverGroup.position.x = 1.16 + currentExplode * 3.66;

        // Stretch floor contact shadow & reveal dashed assembly axes when exploded
        shadowPlane.scale.set(1 + currentExplode * 0.85, 1, 1);
        const showGuides = currentExplode > 0.03;
        axialGuideLine.visible = showGuides;
        verticalGuideLine.visible = showGuides;
        guideLineMat.opacity = currentExplode * 0.6;

        // 3. Smoothly damped Motor Spin + Centrifugal Switch Physics
        const targetRpm = isSpinningRef.current ? 1 : 0;
        currentRpm = THREE.MathUtils.damp(currentRpm, targetRpm, 2.8, dt);

        const omega = currentRpm * 7.2; // rad/s visual spin rate
        const dAngle = omega * dt;
        pemutarSpinGroup.rotation.x += dAngle;
        aciSpinGroup.rotation.x += dAngle;
        kipasSpinGroup.rotation.x += dAngle;
        suisSpinGroup.rotation.x += dAngle;
        bearingBallOrbits[0].rotation.x += dAngle * 0.48;
        bearingBallOrbits[1].rotation.x += dAngle * 0.48;

        // Centrifugal switch opens smoothly above 75% speed
        const switchOpenFactor = THREE.MathUtils.clamp(
          (currentRpm - 0.68) / 0.22,
          0,
          1
        );
        const weightRadius = 0.35 + switchOpenFactor * 0.13;
        flyweightTop.position.y = weightRadius;
        flyweightBottom.position.y = -weightRadius;
        slidingSpool.position.x = -0.06 + switchOpenFactor * 0.085;
        contactArm.rotation.z = switchOpenFactor * 0.26;

        const roundedRpm = Math.round(currentRpm * 100);
        if (Math.abs(roundedRpm - lastReportedRpm) >= 2) {
          lastReportedRpm = roundedRpm;
          setRpmPct(roundedRpm);
        }

        // 4. Emissive highlight for selected & hovered part
        const activeId = selectedIdRef.current;
        const hoverId = hoveredIdRef.current;
        for (const pid of Object.keys(partMaterials)) {
          const mats = partMaterials[pid];
          const isSelected = pid === activeId;
          const isHovered = pid === hoverId && !isSelected;
          const targetIntensity = isSelected ? 0.34 : isHovered ? 0.18 : 0;
          const targetCol = isSelected
            ? selectEmissiveColor
            : isHovered
            ? hoverEmissiveColor
            : zeroEmissiveColor;

          for (let i = 0; i < mats.length; i++) {
            const mat = mats[i];
            mat.emissive.lerp(targetCol, Math.min(1, dt * 10));
            mat.emissiveIntensity = THREE.MathUtils.damp(
              mat.emissiveIntensity,
              targetIntensity,
              10,
              dt
            );
          }
        }

        // 5. Smooth camera preset glide (reset or exploded framing)
        if (cameraPresetRef.current.trigger !== lastPresetTrigger) {
          lastPresetTrigger = cameraPresetRef.current.trigger;
          const isExp = cameraPresetRef.current.mode === 'exploded';
          targetCamPos = isExp ? EXPLODED_CAM_POS : DEFAULT_CAM_POS;
          targetCamLook = isExp ? EXPLODED_CAM_TARGET : DEFAULT_CAM_TARGET;
          isGlidingCamera = true;
        }
        if (isGlidingCamera) {
          camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            targetCamPos.x,
            5.2,
            dt
          );
          camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            targetCamPos.y,
            5.2,
            dt
          );
          camera.position.z = THREE.MathUtils.damp(
            camera.position.z,
            targetCamPos.z,
            5.2,
            dt
          );
          controls.target.x = THREE.MathUtils.damp(
            controls.target.x,
            targetCamLook.x,
            5.2,
            dt
          );
          controls.target.y = THREE.MathUtils.damp(
            controls.target.y,
            targetCamLook.y,
            5.2,
            dt
          );
          controls.target.z = THREE.MathUtils.damp(
            controls.target.z,
            targetCamLook.z,
            5.2,
            dt
          );
          if (camera.position.distanceTo(targetCamPos) < 0.03) {
            isGlidingCamera = false;
          }
        }

        controls.update();
        renderer.render(scene, camera);
      }

      scheduleNextFrame(tick);
    };

    scheduleNextFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      controls.removeEventListener('start', cancelCameraGlide);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        handleContextLost
      );
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleContextRestored
      );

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
      axialGuideGeo.dispose();
      verticalGuideGeo.dispose();
      guideLineMat.dispose();
      statorLamTex.dispose();
      rotorLamTex.dispose();
      copperTex.dispose();
      shadowTex.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleToggleExplode = () => {
    const nextExplode = explode > 0.5 ? 0 : 1;
    setExplode(nextExplode);
    cameraPresetRef.current = {
      trigger: cameraPresetRef.current.trigger + 1,
      mode: nextExplode > 0.5 ? 'exploded' : 'default',
    };
  };

  const handleResetCamera = () => {
    setExplode(0);
    setIsCutaway(true);
    cameraPresetRef.current = {
      trigger: cameraPresetRef.current.trigger + 1,
      mode: 'default',
    };
  };

  if (webglError) {
    return (
      <div className="w-full h-[360px] sm:h-[400px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-6 text-center gap-3">
        <AlertTriangle className="w-8 h-8 text-amber-500" />
        <p className="text-sm text-slate-700 dark:text-slate-300 max-w-md">
          {webglError}
        </p>
        {onFallback2D && (
          <button
            type="button"
            onClick={onFallback2D}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
          >
            Buka Rajah Keratan 2D
          </button>
        )}
      </div>
    );
  }

  const switchOpen = rpmPct >= 75;
  const activePartInfo = MOTOR_PARTS_HOTSPOTS.find((p) => p.id === selectedId);
  const expanded = isFullscreen || ar.isArActive;

  return (
    <div
      className={
        expanded
          ? 'fixed inset-0 z-[110] w-screen h-dvh flex flex-col bg-[#0b1324] overflow-hidden select-none'
          : 'relative w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#eef2fa] dark:bg-[#0b1324] overflow-hidden select-none'
      }
    >
      {/* Viewport Container (AR Camera Video + Transparent WebGL Canvas) */}
      <div
        className={
          expanded
            ? 'relative flex-1 w-full min-h-0 overflow-hidden'
            : 'relative w-full h-[310px] sm:h-[365px] xl:h-[390px] overflow-hidden'
        }
      >
        {/* Live Camera Passthrough Layer for AR Mode */}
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

        {/* Subtle AR Framing Corners (No backdrop-filter over WebGL) */}
        {ar.isArActive && !ar.arError && (
          <div className="pointer-events-none absolute inset-4 z-10">
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-emerald-400/80 rounded-tl-md" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-emerald-400/80 rounded-tr-md" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-emerald-400/80 rounded-bl-md" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-emerald-400/80 rounded-br-md" />
          </div>
        )}

        {/* Dedicated WebGL Mount Container */}
        <div
          ref={mountRef}
          className="relative z-10 w-full h-full"
          aria-label="Model 3D Interaktif Binaan Asas Motor AU Satu Fasa"
        />

        {/* AR Camera Error Banner */}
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

        {/* Top-Left Compact Telemetry Label (Solid non-blurred surface over WebGL) */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 flex flex-wrap items-center gap-1.5 max-w-[60%]">
          {ar.isArActive && (
            <div className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold shadow-xs">
              MOD AR LANGSUNG
            </div>
          )}
          <div className="px-2.5 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[11px] sm:text-xs font-semibold text-slate-800 dark:text-slate-100 shadow-xs">
            Dipilih:{' '}
            <span className="text-indigo-600 dark:text-indigo-400">
              {PART_NAMES_MAP[selectedId] || selectedId}
            </span>
            {expanded && activePartInfo && (
              <span className="hidden md:inline font-normal text-slate-600 dark:text-slate-300">
                {' '}
                — {activePartInfo.summary}
              </span>
            )}
          </div>
          {hoveredPartId && hoveredPartId !== selectedId && (
            <div className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-semibold shadow-xs">
              Klik: {PART_NAMES_MAP[hoveredPartId] || hoveredPartId}
            </div>
          )}
        </div>

        {/* Top-Right Telemetry, AR Trigger & Fullscreen Toggle */}
        <div className="absolute top-2.5 right-2.5 z-20 flex flex-wrap items-center justify-end gap-1.5">
          {!ar.isArActive && (
            <div className="pointer-events-none hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-200 shadow-xs">
              <span className="tabular-nums">Laju: {rpmPct}%</span>
              <span aria-hidden="true" className="text-slate-400">
                |
              </span>
              <span
                className={
                  switchOpen
                    ? 'text-teal-700 dark:text-teal-400'
                    : 'text-amber-600 dark:text-amber-400'
                }
              >
                Suis Empar: {switchOpen ? 'BUKA' : 'TUTUP'}
              </span>
            </div>
          )}

          {ar.isArActive ? (
            <>
              <button
                type="button"
                onClick={() => ar.adjustScale(-0.15)}
                className="inline-flex items-center px-2 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-emerald-500 shadow-xs cursor-pointer"
                title="Kecilkan saiz AR"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => ar.adjustScale(0.15)}
                className="inline-flex items-center px-2 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-emerald-500 shadow-xs cursor-pointer"
                title="Besarkan saiz AR"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={ar.flipCamera}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-800 dark:text-slate-100 hover:border-emerald-500 shadow-xs cursor-pointer"
                title="Tukar kamera depan / belakang"
              >
                <SwitchCamera className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="hidden sm:inline">Tukar Kamera</span>
              </button>
              <button
                type="button"
                onClick={ar.stopAr}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold shadow-xs cursor-pointer"
                title="Keluar Mod AR (Esc)"
              >
                <X className="w-3.5 h-3.5" />
                <span>Tutup AR</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => ar.startAr('environment')}
                disabled={ar.isStarting}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-xs cursor-pointer disabled:opacity-60"
                title="Buka Mod AR menggunakan kamera untuk melihat motor di dunia sebenar"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>{ar.isStarting ? 'Membuka...' : 'Mod AR'}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-800 dark:text-slate-100 hover:border-indigo-500 shadow-xs cursor-pointer"
                title={isFullscreen ? 'Keluar skrin penuh (Esc)' : 'Paparan skrin penuh 3D'}
              >
                {isFullscreen ? (
                  <Minimize className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <Maximize className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                )}
                <span>{isFullscreen ? 'Keluar' : 'Skrin Penuh'}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Fullscreen / AR Quick Part Selector Bar */}
      {expanded && (
        <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto">
          {MOTOR_PARTS_HOTSPOTS.map((part, idx) => {
            const active = part.id === selectedId;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => onSelect(part.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <span className="font-mono mr-1">{idx + 1}.</span>
                {part.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Compact Bottom Control Bar (Solid non-blurred backing) */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleExplode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer interactive-transition border ${
              explode > 0.5
                ? 'bg-amber-600 text-white border-amber-600 hover:bg-amber-700'
                : 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700 hover:bg-amber-100 dark:hover:bg-amber-900/60'
            }`}
            title="Pecahkan semua komponen motor atau cantum semula"
          >
            {explode > 0.5 ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
            <span>{explode > 0.5 ? 'Cantum Semula' : 'Pecahkan 3D'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsSpinning((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer interactive-transition border ${
              isSpinning
                ? 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
            }`}
          >
            {isSpinning ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            <span>{isSpinning ? 'Henti' : 'Putar'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsCutaway((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer interactive-transition border ${
              isCutaway
                ? 'bg-teal-600 text-white border-teal-600 hover:bg-teal-700'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-teal-400'
            }`}
            title="Tukar paparan keratan rentas atau penutup penuh"
          >
            {isCutaway ? (
              <Eye className="w-3.5 h-3.5" />
            ) : (
              <EyeOff className="w-3.5 h-3.5" />
            )}
            <span>{isCutaway ? 'Keratan' : 'Penuh'}</span>
          </button>

          <button
            type="button"
            onClick={handleResetCamera}
            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold cursor-pointer interactive-transition border bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
            title="Set semula sudut kamera"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Exploded View Slider */}
        <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
          <Layers className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(explode * 100)}
            onChange={(e) => setExplode(Number(e.target.value) / 100)}
            className="w-24 sm:w-28 accent-amber-600 cursor-pointer"
            aria-label="Gelangsar ceraian komponen 3D"
          />
          <span className="font-mono tabular-nums text-[11px] w-8 text-right text-slate-500 dark:text-slate-400">
            {Math.round(explode * 100)}%
          </span>
        </label>
      </div>
    </div>
  );
};
