import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EMOTIONS, EMOTIONS_BY_ID } from '../data/neuroData.js';

const MAX_SPOTS = 8;
const BRAIN_BASE_SCALE = 0.72;

const VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uIsInner;
  uniform float uMeshBoost;
  uniform float uDimFactor;
  uniform vec3 uBaseColor;
  uniform vec3 uRimColor;

  uniform vec3 uSpotPos[${MAX_SPOTS}];
  uniform float uSpotRad[${MAX_SPOTS}];
  uniform vec3 uSpotColorA[${MAX_SPOTS}];
  uniform vec3 uSpotColorB[${MAX_SPOTS}];
  uniform float uSpotWeight[${MAX_SPOTS}];

  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  float organicNoise(vec3 p, float t) {
    float n1 = sin(p.x * 5.6 + t * 1.3) * cos(p.y * 6.0 - t * 1.0) * sin(p.z * 5.2 + t * 0.85);
    float n2 = sin(p.x * 11.0 - t * 1.7 + p.z * 7.5) * cos(p.y * 9.8 + t * 1.2);
    return 0.55 + 0.30 * n1 + 0.15 * n2;
  }

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(vViewDir);
    float ndotv = abs(dot(N, V));

    float fresnel = pow(1.0 - ndotv, uIsInner > 0.5 ? 1.85 : 2.35);
    float ridge = pow(1.0 - ndotv, 4.8);

    float scanWave = 0.5 + 0.5 * sin(vLocalPos.y * 3.8 - uTime * 1.45);
    float shimmer = 0.90 + 0.10 * scanWave;

    vec3 baseCol = mix(uBaseColor * 0.42, uRimColor * 0.88, fresnel);
    baseCol += vec3(0.16, 0.58, 0.95) * ridge * 0.42;

    float baseAlpha = uIsInner > 0.5
      ? (0.06 + fresnel * 0.24)
      : (0.022 + fresnel * 0.27 + ridge * 0.14);

    vec3 glowAccum = vec3(0.0);
    float glowStrength = 0.0;
    float pulse = 0.90 + 0.10 * sin(uTime * 3.0);
    float turb = organicNoise(vLocalPos, uTime);

    for (int i = 0; i < ${MAX_SPOTS}; i++) {
      float w = uSpotWeight[i];
      if (w > 0.004) {
        float dist = distance(vLocalPos, uSpotPos[i]);
        float rad = max(uSpotRad[i], 0.001);
        float falloff = clamp(1.0 - dist / rad, 0.0, 1.0);
        float shape = pow(falloff, 1.55) * (0.72 + 0.44 * turb) * w * pulse;

        vec3 sCol = mix(uSpotColorB[i], uSpotColorA[i], clamp(falloff * 1.2 + turb * 0.2, 0.0, 1.0));
        vec3 richCore = sCol * (1.05 + pow(falloff, 2.0) * 0.85);
        glowAccum += richCore * shape * (0.92 + fresnel * 1.65);
        glowStrength += shape;
      }
    }

    if (uMeshBoost > 0.01 && glowStrength > 0.01) {
      glowAccum *= (1.0 + uMeshBoost * 0.24);
    }

    float heatFactor = clamp(glowStrength * 1.45, 0.0, 1.0);
    vec3 restingCol = baseCol * shimmer * uDimFactor;
    vec3 finalCol = mix(restingCol, glowAccum, heatFactor);
    float finalAlpha = clamp(baseAlpha * mix(uDimFactor, 1.0, 0.45) + heatFactor * (0.28 + fresnel * 0.34), 0.0, 0.88);

    gl_FragColor = vec4(finalCol, finalAlpha);
  }
`;

function createSoftGlowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.24, 'rgba(255, 255, 255, 0.65)');
  g.addColorStop(0.58, 'rgba(255, 255, 255, 0.16)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function BrainScene3D({
  activeEmotionId = null,
  heatmapScores = null, // { alegria: 0..1, rabia: 0..1, ... } o mapa completo del atlas
  autoRotate = true,
  showPlexus = true,
  showMarkers = true,
  resetSignal = 0,
}) {
  const containerRef = useRef(null);
  const markerRefs = useRef([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const propsRef = useRef({
    activeEmotionId,
    heatmapScores,
    autoRotate,
    showPlexus,
    showMarkers,
  });
  propsRef.current = {
    activeEmotionId,
    heatmapScores,
    autoRotate,
    showPlexus,
    showMarkers,
  };

  const cameraTargetPosRef = useRef(null);
  const lastEmotionRef = useRef(null);

  useEffect(() => {
    if (activeEmotionId && activeEmotionId !== lastEmotionRef.current) {
      const emo = EMOTIONS_BY_ID[activeEmotionId];
      if (emo && emo.cameraPos) {
        cameraTargetPosRef.current = new THREE.Vector3(...emo.cameraPos);
      }
    }
    lastEmotionRef.current = activeEmotionId;
  }, [activeEmotionId]);

  useEffect(() => {
    if (resetSignal > 0) {
      cameraTargetPosRef.current = new THREE.Vector3(4.5, 1.05, 3.6);
    }
  }, [resetSignal]);

  const currentMarkers = (() => {
    if (activeEmotionId && EMOTIONS_BY_ID[activeEmotionId]) {
      const emo = EMOTIONS_BY_ID[activeEmotionId];
      return emo.markers.map((m) => ({ ...m, hex: emo.colorHex }));
    }
    if (heatmapScores) {
      return EMOTIONS.filter((emo) => (heatmapScores[emo.id] || 0) > 0.08).map((emo) => ({
        code: emo.markers[0].code,
        label:
          heatmapScores[emo.id] === 1 && Object.values(heatmapScores).every((v) => v === 1)
            ? emo.shortName
            : `${emo.shortName} · ${Math.round((heatmapScores[emo.id] || 0) * 100)}%`,
        pos: emo.markers[0].pos,
        hex: emo.colorHex,
      }));
    }
    return [];
  })();

  const currentMarkersRef = useRef(currentMarkers);
  currentMarkersRef.current = currentMarkers;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02050c, 0.042);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(4.5, 1.05, 3.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.minDistance = 3.5;
    controls.maxDistance = 10.5;
    controls.autoRotate = propsRef.current.autoRotate;
    controls.autoRotateSpeed = 0.9;
    controls.target.set(0, 0.02, 0);

    const onControlStart = () => {
      cameraTargetPosRef.current = null;
    };
    controls.addEventListener('start', onControlStart);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const brainGroup = new THREE.Group();
    brainGroup.scale.setScalar(BRAIN_BASE_SCALE);
    brainGroup.position.set(0, 0.08, 0);
    rootGroup.add(brainGroup);

    const sharedUniforms = {
      uTime: { value: 0 },
      uDimFactor: { value: 1.0 },
      uBaseColor: { value: new THREE.Color(0x1680f5) },
      uRimColor: { value: new THREE.Color(0x6dd5ff) },
      uSpotPos: { value: Array.from({ length: MAX_SPOTS }, () => new THREE.Vector3(0, 0, 0)) },
      uSpotRad: { value: new Array(MAX_SPOTS).fill(0.5) },
      uSpotColorA: { value: Array.from({ length: MAX_SPOTS }, () => new THREE.Color(0xfbbf24)) },
      uSpotColorB: { value: Array.from({ length: MAX_SPOTS }, () => new THREE.Color(0xff5268)) },
      uSpotWeight: { value: new Array(MAX_SPOTS).fill(0) },
    };

    const meshMaterials = [];

    const loader = new GLTFLoader();
    loader.load(
      `${import.meta.env.BASE_URL}models/brain.glb`,
      (gltf) => {
        const model = gltf.scene;
        model.traverse((child) => {
          if (!child.isMesh) return;
          child.geometry.computeVertexNormals();
          const name = (child.name || '').toLowerCase();
          const isInner =
            name.includes('hippocampus') ||
            name.includes('ventricle') ||
            name.includes('aqueduct');

          const mat = new THREE.ShaderMaterial({
            vertexShader: VERTEX_SHADER,
            fragmentShader: FRAGMENT_SHADER,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            side: isInner ? THREE.DoubleSide : THREE.FrontSide,
            uniforms: {
              ...sharedUniforms,
              uIsInner: { value: isInner ? 1.0 : 0.0 },
              uMeshBoost: { value: 0.0 },
            },
          });

          child.material = mat;
          child.renderOrder = isInner ? 1 : 2;
          meshMaterials.push({ name, mat, isInner });
        });

        brainGroup.add(model);
        setLoading(false);
      },
      undefined,
      (err) => {
        console.error('Error cargando modelo 3D brain.glb:', err);
        setLoadError('No se pudo cargar el modelo anatómico 3D.');
        setLoading(false);
      }
    );

    const glowTexture = createSoftGlowTexture();

    const internalOrbs = [];
    for (let i = 0; i < MAX_SPOTS; i++) {
      const spMat = new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0xff8c2b,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
      });
      const sprite = new THREE.Sprite(spMat);
      sprite.renderOrder = 3;
      brainGroup.add(sprite);
      internalOrbs.push(sprite);
    }

    const fiberGroup = new THREE.Group();
    brainGroup.add(fiberGroup);
    let currentFiberEmotion = null;
    let fiberCurve = null;
    let fiberMesh = null;
    const sparkSprites = [];
    for (let i = 0; i < 8; i++) {
      const sm = new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0xffbb55,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
      });
      const sp = new THREE.Sprite(sm);
      sp.scale.set(0.14, 0.14, 0.14);
      sp.renderOrder = 4;
      fiberGroup.add(sp);
      sparkSprites.push(sp);
    }

    function rebuildFiberForEmotion(emotionId) {
      if (fiberMesh) {
        fiberGroup.remove(fiberMesh);
        fiberMesh.geometry.dispose();
        fiberMesh.material.dispose();
        fiberMesh = null;
      }
      fiberCurve = null;
      currentFiberEmotion = emotionId;

      const emo = emotionId ? EMOTIONS_BY_ID[emotionId] : null;
      if (!emo || !emo.fiberArc) return;

      const { start, mid, end } = emo.fiberArc;
      fiberCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...start),
        new THREE.Vector3(...mid),
        new THREE.Vector3(...end)
      );
      const tubeGeo = new THREE.TubeGeometry(fiberCurve, 36, 0.022, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(emo.colorHex),
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      fiberMesh = new THREE.Mesh(tubeGeo, tubeMat);
      fiberMesh.renderOrder = 3;
      fiberGroup.add(fiberMesh);

      sparkSprites.forEach((sp) => {
        sp.material.color.set(emo.colorHex);
      });
    }

    // Red Plexus 3D Geométrica
    const plexusGroup = new THREE.Group();
    rootGroup.add(plexusGroup);

    const PLEXUS_COUNT = 88;
    const plexusPositions = new Float32Array(PLEXUS_COUNT * 3);
    const plexusNodes = [];

    let seed = 7331;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < PLEXUS_COUNT; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const rad = 1.48 + rand() * 0.92;
      const x = Math.sin(phi) * Math.cos(theta) * rad * 1.15;
      const y = Math.cos(phi) * rad * 0.92 + 0.05;
      const z = Math.sin(phi) * Math.sin(theta) * rad * 1.25;
      plexusNodes.push({
        base: new THREE.Vector3(x, y, z),
        pos: new THREE.Vector3(x, y, z),
        phase: rand() * Math.PI * 2,
        speed: 0.35 + rand() * 0.55,
        amp: 0.05 + rand() * 0.08,
      });
      plexusPositions[i * 3] = x;
      plexusPositions[i * 3 + 1] = y;
      plexusPositions[i * 3 + 2] = z;
    }

    const edgePairs = [];
    for (let i = 0; i < PLEXUS_COUNT; i++) {
      let connections = 0;
      for (let j = i + 1; j < PLEXUS_COUNT; j++) {
        const d = plexusNodes[i].base.distanceTo(plexusNodes[j].base);
        if (d < 1.08 && connections < 5) {
          edgePairs.push([i, j]);
          connections++;
        }
      }
    }

    const linePositions = new Float32Array(edgePairs.length * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x3b8eff,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    plexusGroup.add(new THREE.LineSegments(lineGeo, lineMat));

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(plexusPositions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0xdcf4ff,
      map: glowTexture,
      size: 0.14,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    plexusGroup.add(new THREE.Points(pointsGeo, pointsMat));

    const dustCount = 110;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 3.8 + rand() * 4.5;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      dustPos[i * 3] = Math.sin(ph) * Math.cos(th) * r;
      dustPos[i * 3 + 1] = Math.cos(ph) * r;
      dustPos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * r;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x5fb4ff,
      map: glowTexture,
      size: 0.08,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Points(dustGeo, dustMat));

    const targetWeights = new Array(MAX_SPOTS).fill(0);
    const targetPositions = Array.from({ length: MAX_SPOTS }, () => new THREE.Vector3());
    const targetRads = new Array(MAX_SPOTS).fill(0.5);
    const targetColorA = Array.from({ length: MAX_SPOTS }, () => new THREE.Color(0xfbbf24));
    const targetColorB = Array.from({ length: MAX_SPOTS }, () => new THREE.Color(0xff5268));
    const plexusBaseColor = new THREE.Color(0x3b8eff);
    const plexusCurrentColor = new THREE.Color(0x3b8eff);
    const plexusTargetColor = new THREE.Color(0x3b8eff);

    const tempVec = new THREE.Vector3();
    const markerWorld = new THREE.Vector3();

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const {
        activeEmotionId: actId,
        heatmapScores: heat,
        autoRotate: autoRot,
        showPlexus: plexVis,
        showMarkers: markVis,
      } = propsRef.current;

      sharedUniforms.uTime.value = elapsed;
      controls.autoRotate = autoRot && !cameraTargetPosRef.current;

      if (cameraTargetPosRef.current) {
        camera.position.lerp(cameraTargetPosRef.current, 0.055);
        if (camera.position.distanceTo(cameraTargetPosRef.current) < 0.08) {
          cameraTargetPosRef.current = null;
        }
      }

      controls.update();

      const breathe = BRAIN_BASE_SCALE * (1.0 + Math.sin(elapsed * 1.35) * 0.012);
      brainGroup.scale.setScalar(breathe);
      brainGroup.position.y = 0.08 + Math.sin(elapsed * 1.1) * 0.03;

      const targetDim = actId || heat ? 0.60 : 1.0;
      sharedUniforms.uDimFactor.value += (targetDim - sharedUniforms.uDimFactor.value) * 0.06;

      if (actId && EMOTIONS_BY_ID[actId]) {
        const emo = EMOTIONS_BY_ID[actId];
        if (currentFiberEmotion !== actId) rebuildFiberForEmotion(actId);

        for (let i = 0; i < MAX_SPOTS; i++) {
          if (i < emo.hotspots.length) {
            const h = emo.hotspots[i];
            targetPositions[i].set(...h.pos);
            targetRads[i] = h.radius * 1.32;
            targetColorA[i].setRGB(...emo.rgb);
            targetColorB[i].setRGB(...emo.rgb2);
            targetWeights[i] = i === 0 ? 1.0 : 0.86;
          } else {
            targetWeights[i] = 0.0;
          }
        }
        plexusTargetColor.set(emo.colorHex).lerp(plexusBaseColor, 0.40);
      } else if (heat) {
        if (currentFiberEmotion !== null) rebuildFiberForEmotion(null);
        EMOTIONS.forEach((emo, i) => {
          if (i >= MAX_SPOTS) return;
          const val = heat[emo.id] ?? 0;
          const h = emo.hotspots[0];
          targetPositions[i].set(...h.pos);
          targetRads[i] = h.radius * (0.72 + val * 0.42);
          targetColorA[i].setRGB(...emo.rgb);
          targetColorB[i].setRGB(...emo.rgb2);
          targetWeights[i] = val > 0.04 ? 0.25 + val * 0.85 : 0.0;
        });
        plexusTargetColor.set(0x58c8ff);
      } else {
        if (currentFiberEmotion !== null) rebuildFiberForEmotion(null);
        for (let i = 0; i < MAX_SPOTS; i++) {
          targetWeights[i] = 0.0;
        }
        plexusTargetColor.copy(plexusBaseColor);
      }

      const pulse = 0.88 + 0.12 * Math.sin(elapsed * 3.1);
      for (let i = 0; i < MAX_SPOTS; i++) {
        sharedUniforms.uSpotWeight.value[i] +=
          (targetWeights[i] - sharedUniforms.uSpotWeight.value[i]) * 0.075;
        sharedUniforms.uSpotPos.value[i].lerp(targetPositions[i], 0.12);
        sharedUniforms.uSpotRad.value[i] +=
          (targetRads[i] - sharedUniforms.uSpotRad.value[i]) * 0.1;
        sharedUniforms.uSpotColorA.value[i].lerp(targetColorA[i], 0.1);
        sharedUniforms.uSpotColorB.value[i].lerp(targetColorB[i], 0.1);

        const w = sharedUniforms.uSpotWeight.value[i];
        const orb = internalOrbs[i];
        orb.position.copy(sharedUniforms.uSpotPos.value[i]);
        orb.material.color.copy(sharedUniforms.uSpotColorA.value[i]);
        orb.material.opacity = w * (heat && !actId ? 0.20 : 0.28) * pulse;
        const orbScale = sharedUniforms.uSpotRad.value[i] * 1.45 * (0.95 + 0.07 * pulse);
        orb.scale.set(orbScale, orbScale, 1);
      }

      const activeHighlightSet =
        actId && EMOTIONS_BY_ID[actId] ? new Set(EMOTIONS_BY_ID[actId].highlightMeshes) : null;
      for (const entry of meshMaterials) {
        const tgt = activeHighlightSet && activeHighlightSet.has(entry.name) ? 1.0 : 0.0;
        entry.mat.uniforms.uMeshBoost.value += (tgt - entry.mat.uniforms.uMeshBoost.value) * 0.08;
      }

      if (fiberCurve && fiberMesh) {
        fiberMesh.material.opacity = 0.42 + 0.25 * Math.sin(elapsed * 3.0);
        sparkSprites.forEach((sp, idx) => {
          const t = (elapsed * 0.42 + idx / sparkSprites.length) % 1;
          fiberCurve.getPoint(t, sp.position);
          const edgeFade = Math.sin(t * Math.PI);
          sp.material.opacity = edgeFade * 0.9;
          const s = 0.14 + edgeFade * 0.1;
          sp.scale.set(s, s, 1);
        });
      } else {
        sparkSprites.forEach((sp) => {
          sp.material.opacity = 0;
        });
      }

      plexusGroup.visible = plexVis;
      if (plexVis) {
        plexusGroup.rotation.y = elapsed * 0.04;
        plexusCurrentColor.lerp(plexusTargetColor, 0.05);
        lineMat.color.copy(plexusCurrentColor);
        lineMat.opacity = actId ? 0.28 : 0.23;

        const pArr = pointsGeo.attributes.position.array;
        for (let i = 0; i < PLEXUS_COUNT; i++) {
          const n = plexusNodes[i];
          n.pos.x = n.base.x + Math.sin(elapsed * n.speed + n.phase) * n.amp;
          n.pos.y = n.base.y + Math.cos(elapsed * n.speed * 0.85 + n.phase) * n.amp;
          n.pos.z = n.base.z + Math.sin(elapsed * n.speed * 0.7 + n.phase * 1.4) * n.amp;
          pArr[i * 3] = n.pos.x;
          pArr[i * 3 + 1] = n.pos.y;
          pArr[i * 3 + 2] = n.pos.z;
        }
        pointsGeo.attributes.position.needsUpdate = true;

        const lArr = lineGeo.attributes.position.array;
        for (let k = 0; k < edgePairs.length; k++) {
          const [ia, ib] = edgePairs[k];
          const a = plexusNodes[ia].pos;
          const b = plexusNodes[ib].pos;
          lArr[k * 6] = a.x;
          lArr[k * 6 + 1] = a.y;
          lArr[k * 6 + 2] = a.z;
          lArr[k * 6 + 3] = b.x;
          lArr[k * 6 + 4] = b.y;
          lArr[k * 6 + 5] = b.z;
        }
        lineGeo.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);

      const markers = currentMarkersRef.current;
      const cw = container.clientWidth;
      const ch = container.clientHeight;

      for (let i = 0; i < markers.length; i++) {
        const el = markerRefs.current[i];
        if (!el) continue;
        if (!markVis) {
          el.style.opacity = '0';
          continue;
        }
        const m = markers[i];
        markerWorld.set(m.pos[0], m.pos[1], m.pos[2]).applyMatrix4(brainGroup.matrixWorld);
        tempVec.copy(markerWorld).project(camera);

        const sx = Math.max(18, Math.min(cw - 165, (tempVec.x * 0.5 + 0.5) * cw));
        const sy = Math.max(62, Math.min(ch - 68, (-tempVec.y * 0.5 + 0.5) * ch));

        const toPoint = markerWorld.clone().sub(brainGroup.position).normalize();
        const toCam = camera.position.clone().sub(brainGroup.position).normalize();
        const facing = toPoint.dot(toCam);
        const depthOpacity = tempVec.z > 1 ? 0 : facing > -0.1 ? 0.96 : 0.34;

        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
        el.style.opacity = String(depthOpacity);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObs.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      glowTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
      style={{
        background:
          'radial-gradient(circle at 50% 48%, #071932 0%, #030a18 54%, #010308 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
        {currentMarkers.map((m, idx) => (
          <div
            key={`${m.code}-${m.label}`}
            ref={(el) => {
              markerRefs.current[idx] = el;
            }}
            className="absolute top-0 left-0 will-change-transform transition-opacity duration-200"
            style={{ opacity: 0 }}
          >
            <span
              className="marker-ring absolute w-5 h-5 rounded-full border"
              style={{ borderColor: m.hex, left: 0, top: 0 }}
            />
            <span
              className="absolute w-2.5 h-2.5 rounded-full -translate-x-1/2 -translate-y-1/2"
              style={{
                backgroundColor: m.hex,
                boxShadow: `0 0 12px ${m.hex}, 0 0 4px #ffffff`,
              }}
            />
            <div
              className="absolute left-3.5 -top-3.5 whitespace-nowrap px-2 py-0.5 rounded-md text-[11px] font-mono tracking-wide border shadow-lg flex items-center gap-1.5"
              style={{
                background: 'rgba(3, 10, 22, 0.86)',
                borderColor: `${m.hex}70`,
                backdropFilter: 'blur(8px)',
              }}
            >
              <span className="font-bold" style={{ color: m.hex }}>
                {m.code}
              </span>
              <span className="text-slate-100 font-sans text-[11px] font-medium">
                {m.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {loading && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 z-20 bg-[#02050c]/85">
          <div className="w-10 h-10 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
          <p className="text-xs font-mono tracking-widest uppercase text-cyan-200/80">
            Cargando anatomía cerebral 3D...
          </p>
        </div>
      )}

      {loadError && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <p className="text-sm text-rose-300 bg-rose-950/70 px-4 py-2 rounded-lg border border-rose-500/30">
            {loadError}
          </p>
        </div>
      )}
    </div>
  );
}
