import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  FastForward,
  Gauge,
  Navigation,
  Pause,
  Play,
  Rewind,
} from 'lucide-react';

const STOP_T_POSITIONS = [0.07, 0.21, 0.35, 0.49, 0.63, 0.77, 0.91];

function createBillboardTexture(stop, isPink) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  // Dark obsidian panel
  ctx.fillStyle = '#070a16';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Neon gradient border
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, isPink ? '#ec4899' : '#3b82f6');
  grad.addColorStop(1, isPink ? '#38bdf8' : '#ec4899');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

  // Inner subtle header bar
  ctx.fillStyle = isPink ? 'rgba(236, 72, 153, 0.16)' : 'rgba(59, 130, 246, 0.16)';
  ctx.fillRect(14, 14, canvas.width - 28, 54);

  // Stop number pill text
  ctx.fillStyle = isPink ? '#f472b6' : '#60a5fa';
  ctx.font = '700 26px "Outfit", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(stop.stopNumber, canvas.width / 2, 50);

  // Stop short label
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 46px "Outfit", "Segoe UI", sans-serif';
  ctx.fillText(stop.shortLabel, canvas.width / 2, 118);

  // Location subtitle
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 22px "DM Sans", "Segoe UI", sans-serif';
  ctx.fillText(stop.location, canvas.width / 2, 158);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function buildRibbonGeometry(curve, segments, halfWidth, yOffset = 0, edgeOffset = 0, edgeHalfWidth = 0) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const pt = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();

    const leftWidth = edgeHalfWidth ? edgeOffset - edgeHalfWidth : -halfWidth;
    const rightWidth = edgeHalfWidth ? edgeOffset + edgeHalfWidth : halfWidth;

    const pLeft = pt.clone().addScaledVector(right, leftWidth);
    const pRight = pt.clone().addScaledVector(right, rightWidth);
    pLeft.y += yOffset;
    pRight.y += yOffset;

    positions.push(pLeft.x, pLeft.y, pLeft.z);
    positions.push(pRight.x, pRight.y, pRight.z);

    uvs.push(0, t * 40);
    uvs.push(1, t * 40);

    if (i < segments) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2);
      indices.push(base + 1, base + 3, base + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createCyberRoadster() {
  const carGroup = new THREE.Group();

  // Chassis
  const bodyGeo = new THREE.BoxGeometry(2.3, 0.62, 4.7);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x0b1020,
    metalness: 0.78,
    roughness: 0.22,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = 0.62;
  carGroup.add(body);

  // Neon blue-pink trim strip around body
  const trimGeo = new THREE.BoxGeometry(2.36, 0.1, 4.76);
  const trimMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
  const trim = new THREE.Mesh(trimGeo, trimMat);
  trim.position.y = 0.56;
  carGroup.add(trim);

  // Cabin canopy
  const cabinGeo = new THREE.BoxGeometry(1.72, 0.54, 2.25);
  const cabinMat = new THREE.MeshStandardMaterial({
    color: 0x162244,
    metalness: 0.9,
    roughness: 0.1,
    emissive: 0x1e3a8a,
    emissiveIntensity: 0.35,
  });
  const cabin = new THREE.Mesh(cabinGeo, cabinMat);
  cabin.position.set(0, 1.14, -0.15);
  carGroup.add(cabin);

  // Rear neon pink spoiler
  const spoilerWing = new THREE.Mesh(
    new THREE.BoxGeometry(2.25, 0.1, 0.42),
    new THREE.MeshBasicMaterial({ color: 0xec4899 })
  );
  spoilerWing.position.set(0, 1.18, -2.15);
  carGroup.add(spoilerWing);

  // Headlights (front is +Z in local space)
  const headlightMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
  const leftHead = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.12), headlightMat);
  leftHead.position.set(-0.72, 0.66, 2.36);
  const rightHead = leftHead.clone();
  rightHead.position.x = 0.72;
  carGroup.add(leftHead, rightHead);

  // Headlight beams projected onto road
  const beamGeo = new THREE.ConeGeometry(1.6, 8.5, 16, 1, true);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beam = new THREE.Mesh(beamGeo, beamMat);
  beam.rotation.x = -Math.PI / 2;
  beam.position.set(0, 0.45, 6.4);
  carGroup.add(beam);

  // Taillights (pink)
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xf43f8e });
  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.14, 0.1), tailMat);
  tailBar.position.set(0, 0.68, -2.36);
  carGroup.add(tailBar);

  // Underglow plane
  const underglow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 4.9),
    new THREE.MeshBasicMaterial({
      color: 0xec4899,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  underglow.rotation.x = -Math.PI / 2;
  underglow.position.y = 0.12;
  carGroup.add(underglow);

  // 4 Wheels
  const wheels = [];
  const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.34, 18);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x05070e, roughness: 0.6 });
  const rimGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.36, 12);
  rimGeo.rotateZ(Math.PI / 2);

  const wheelCoords = [
    [-1.18, 0.42, 1.45, 0x38bdf8],
    [1.18, 0.42, 1.45, 0x38bdf8],
    [-1.18, 0.42, -1.45, 0xec4899],
    [1.18, 0.42, -1.45, 0xec4899],
  ];

  wheelCoords.forEach(([wx, wy, wz, rimColor]) => {
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(wx, wy, wz);
    wheelGroup.add(new THREE.Mesh(wheelGeo, wheelMat));
    wheelGroup.add(new THREE.Mesh(rimGeo, new THREE.MeshBasicMaterial({ color: rimColor })));
    carGroup.add(wheelGroup);
    wheels.push(wheelGroup);
  });

  return { carGroup, wheels };
}

export default function RealTime3DRoad({ stops, activeStopId, onSelectStop, requestedStop }) {
  const mountRef = useRef(null);
  const speedTextRef = useRef(null);
  const progressBarRef = useRef(null);
  const sliderRef = useRef(null);

  const [isCruising, setIsCruising] = useState(true);
  const [cameraMode, setCameraMode] = useState('chase'); // 'chase' | 'low' | 'aerial'
  const [webglError, setWebglError] = useState(false);

  // Mutable simulation state shared with rAF loop without React re-renders
  const simRef = useRef({
    t: STOP_T_POSITIONS[0],
    targetT: null,
    speed: 0,
    manualDrive: 0, // -1 reverse, 0 none, 1 forward
    isCruising: true,
    cameraMode: 'chase',
    yawOffset: 0,
    pitchOffset: 0,
    activeIndex: 0,
  });

  const activeIndex = Math.max(
    0,
    stops.findIndex((s) => s.id === activeStopId)
  );

  // Sync UI state into ref
  useEffect(() => {
    simRef.current.isCruising = isCruising;
  }, [isCruising]);

  useEffect(() => {
    simRef.current.cameraMode = cameraMode;
  }, [cameraMode]);

  // Drive to requested stop when clicked from nav or stop buttons
  useEffect(() => {
    if (!requestedStop?.id) return;
    const idx = stops.findIndex((s) => s.id === requestedStop.id);
    if (idx !== -1) {
      simRef.current.targetT = STOP_T_POSITIONS[idx];
      simRef.current.isCruising = false;
      setIsCruising(false);
    }
  }, [requestedStop, stops]);

  const driveToStopIndex = (idx) => {
    const clampedIdx = Math.max(0, Math.min(stops.length - 1, idx));
    simRef.current.targetT = STOP_T_POSITIONS[clampedIdx];
    simRef.current.isCruising = false;
    setIsCruising(false);
    onSelectStop(stops[clampedIdx].id);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return undefined;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x04050b, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04050b, 0.0072);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.5, 450);

    // Lighting (Black, Electric Blue, Hot Pink)
    scene.add(new THREE.AmbientLight(0x94a3b8, 0.7));
    const dirLight = new THREE.DirectionalLight(0x60a5fa, 1.35);
    dirLight.position.set(25, 45, 20);
    scene.add(dirLight);
    const pinkLight = new THREE.PointLight(0xec4899, 2.2, 120);
    pinkLight.position.set(-20, 22, -40);
    scene.add(pinkLight);

    // Cyber Grid Ground Plane
    const groundY = -6;
    const groundGeo = new THREE.PlaneGeometry(600, 900);
    const groundMat = new THREE.MeshBasicMaterial({ color: 0x04060d });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, groundY - 0.1, 180);
    scene.add(ground);

    const grid = new THREE.GridHelper(640, 80, 0xec4899, 0x1d4ed8);
    grid.position.set(0, groundY, 180);
    grid.material.opacity = 0.34;
    grid.material.transparent = true;
    scene.add(grid);

    // Starfield Particles (Blue & Pink)
    const starCount = 1100;
    const starPos = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const cBlue = new THREE.Color(0x38bdf8);
    const cPink = new THREE.Color(0xec4899);
    for (let i = 0; i < starCount; i += 1) {
      starPos[i * 3] = (Math.random() - 0.5) * 340;
      starPos[i * 3 + 1] = Math.random() * 110 - 2;
      starPos[i * 3 + 2] = Math.random() * 520 - 60;
      const col = Math.random() > 0.45 ? cBlue : cPink;
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ size: 0.75, vertexColors: true, transparent: true, opacity: 0.85 })
    );
    scene.add(stars);

    // Sweeping 3D Road Curve (X curves + Y hills + Z forward)
    const curvePoints = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-18, 2.2, 55),
      new THREE.Vector3(20, 4.5, 115),
      new THREE.Vector3(-14, 1.5, 175),
      new THREE.Vector3(24, 5.4, 240),
      new THREE.Vector3(-20, 3.0, 305),
      new THREE.Vector3(14, 6.2, 370),
      new THREE.Vector3(0, 4.0, 440),
    ];
    const roadCurve = new THREE.CatmullRomCurve3(curvePoints);

    // Road Deck
    const roadMesh = new THREE.Mesh(
      buildRibbonGeometry(roadCurve, 480, 5.6, 0),
      new THREE.MeshStandardMaterial({
        color: 0x080c18,
        roughness: 0.55,
        metalness: 0.35,
      })
    );
    scene.add(roadMesh);

    // Road Side Thickness (Under-deck)
    const underDeck = new THREE.Mesh(
      buildRibbonGeometry(roadCurve, 480, 5.9, -0.45),
      new THREE.MeshBasicMaterial({ color: 0x04060e })
    );
    scene.add(underDeck);

    // Left Neon Blue Guardrail & Right Neon Pink Guardrail
    const leftRail = new THREE.Mesh(
      buildRibbonGeometry(roadCurve, 480, 0, 0.12, -5.65, 0.34),
      new THREE.MeshBasicMaterial({ color: 0x3b82f6 })
    );
    const rightRail = new THREE.Mesh(
      buildRibbonGeometry(roadCurve, 480, 0, 0.12, 5.65, 0.34),
      new THREE.MeshBasicMaterial({ color: 0xec4899 })
    );
    scene.add(leftRail, rightRail);

    // Dashed Center Lane Markings along the 3D Road
    const dashCount = 110;
    const dashGeo = new THREE.BoxGeometry(0.28, 0.05, 1.8);
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xf472b6 });
    const dashInst = new THREE.InstancedMesh(dashGeo, dashMat, dashCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < dashCount; i += 1) {
      const t = (i + 0.5) / dashCount;
      const pt = roadCurve.getPointAt(t);
      const tan = roadCurve.getTangentAt(t);
      dummy.position.set(pt.x, pt.y + 0.04, pt.z);
      dummy.lookAt(pt.clone().add(tan));
      dummy.updateMatrix();
      dashInst.setMatrixAt(i, dummy.matrix);
    }
    scene.add(dashInst);

    // Elevated Highway Support Pillars
    const pillarCount = 20;
    const pillarGeo = new THREE.BoxGeometry(0.9, 1, 0.9);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.4,
    });
    for (let i = 0; i < pillarCount; i += 1) {
      const t = (i + 0.5) / pillarCount;
      const pt = roadCurve.getPointAt(t);
      const pillarHeight = pt.y - groundY;
      if (pillarHeight > 0.5) {
        const pillar = new THREE.Mesh(pillarGeo, pillarMat);
        pillar.scale.y = pillarHeight;
        pillar.position.set(pt.x, groundY + pillarHeight / 2 - 0.3, pt.z);
        scene.add(pillar);
      }
    }

    // 7 Milestone Neon Archway Gates + 3D Holographic Billboards
    const gateGroups = [];
    const clickableMeshes = [];
    const disposableTextures = [];

    stops.forEach((stop, idx) => {
      const t = STOP_T_POSITIONS[idx] ?? (idx + 1) / (stops.length + 1);
      const pt = roadCurve.getPointAt(t);
      const tan = roadCurve.getTangentAt(t).normalize();
      const isPink = idx % 2 === 1;
      const gateColor = isPink ? 0xec4899 : 0x3b82f6;

      const gate = new THREE.Group();
      gate.position.copy(pt);
      gate.lookAt(pt.clone().add(tan));

      // Pillars
      const colGeo = new THREE.BoxGeometry(0.55, 8.2, 0.55);
      const colMat = new THREE.MeshBasicMaterial({ color: gateColor });
      const leftCol = new THREE.Mesh(colGeo, colMat);
      leftCol.position.set(-6.2, 4.0, 0);
      const rightCol = new THREE.Mesh(colGeo, colMat);
      rightCol.position.set(6.2, 4.0, 0);
      gate.add(leftCol, rightCol);

      // Top Arch Bar
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(13.0, 0.65, 0.65), colMat);
      topBar.position.set(0, 8.1, 0);
      gate.add(topBar);

      // Holographic Billboard Sign (facing oncoming car along -Z)
      const tex = createBillboardTexture(stop, isPink);
      disposableTextures.push(tex);
      const signGeo = new THREE.PlaneGeometry(10.8, 3.25);
      const signMat = new THREE.MeshBasicMaterial({
        map: tex,
        side: THREE.DoubleSide,
      });
      const signMesh = new THREE.Mesh(signGeo, signMat);
      signMesh.position.set(0, 9.9, 0);
      signMesh.userData = { stopIndex: idx };
      gate.add(signMesh);
      clickableMeshes.push(signMesh);

      // Floating 3D Octahedron Beacon
      const beacon = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.85, 0),
        new THREE.MeshBasicMaterial({
          color: isPink ? 0x38bdf8 : 0xf472b6,
          wireframe: true,
        })
      );
      beacon.position.set(0, 12.6, 0);
      gate.add(beacon);

      scene.add(gate);
      gateGroups.push({ gate, beacon, t, idx });
    });

    // 3D Cyber Roadster
    const { carGroup, wheels } = createCyberRoadster();
    scene.add(carGroup);

    // Input Listeners (Keyboard + Pointer Drag Orbit + Gate Click Raycast)
    const keys = { forward: false, backward: false };
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') {
        keys.forward = true;
        simRef.current.targetT = null;
      } else if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') {
        keys.backward = true;
        simRef.current.targetT = null;
      } else if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        setIsCruising((prev) => !prev);
      }
    };
    const onKeyUp = (e) => {
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') keys.forward = false;
      if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') keys.backward = false;
    };

    let dragging = false;
    let movedDuringDrag = false;
    let lastX = 0;
    let lastY = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const domEl = renderer.domElement;
    const onPointerDown = (e) => {
      dragging = true;
      movedDuringDrag = false;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) movedDuringDrag = true;
      lastX = e.clientX;
      lastY = e.clientY;
      simRef.current.yawOffset = Math.max(-1.3, Math.min(1.3, simRef.current.yawOffset - dx * 0.0045));
      simRef.current.pitchOffset = Math.max(-0.35, Math.min(0.6, simRef.current.pitchOffset + dy * 0.003));
    };
    const onPointerUp = (e) => {
      if (dragging && !movedDuringDrag) {
        const rect = domEl.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData.stopIndex;
          if (typeof hitIdx === 'number') {
            driveToStopIndex(hitIdx);
          }
        }
      }
      dragging = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Main 60fps Animation Loop
    let animId = 0;
    let prevTime = performance.now();
    const camTargetPos = new THREE.Vector3();
    const camLookTarget = new THREE.Vector3();

    const animate = (now) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      const sim = simRef.current;
      const driveInput = (keys.forward ? 1 : 0) - (keys.backward ? 1 : 0) + sim.manualDrive;

      if (driveInput !== 0) {
        sim.targetT = null;
        sim.speed = THREE.MathUtils.lerp(sim.speed, driveInput * 0.075, dt * 4.5);
      } else if (sim.targetT !== null) {
        const diff = sim.targetT - sim.t;
        if (Math.abs(diff) < 0.0015) {
          sim.t = sim.targetT;
          sim.targetT = null;
          sim.speed = 0;
        } else {
          sim.speed = THREE.MathUtils.clamp(diff * 2.2, -0.095, 0.095);
        }
      } else if (sim.isCruising) {
        sim.speed = THREE.MathUtils.lerp(sim.speed, 0.022, dt * 2.5);
      } else {
        sim.speed = THREE.MathUtils.lerp(sim.speed, 0, dt * 4);
      }

      sim.t += sim.speed * dt;
      if (sim.t > 0.96) {
        if (sim.isCruising) {
          sim.t = 0.04;
        } else {
          sim.t = 0.96;
          sim.speed = 0;
        }
      } else if (sim.t < 0.02) {
        sim.t = 0.02;
        sim.speed = 0;
      }

      // Position & orient car on the 3D road
      const carPos = roadCurve.getPointAt(sim.t);
      const carTan = roadCurve.getTangentAt(sim.t).normalize();
      const lookPoint = carPos.clone().add(carTan);

      carGroup.position.copy(carPos);
      carGroup.lookAt(lookPoint);

      // Spin wheels proportionally to speed
      wheels.forEach((w) => {
        w.rotation.x += sim.speed * 180 * dt;
      });

      // Spin floating beacons & highlight nearest gate
      let nearestIdx = 0;
      let nearestDist = Infinity;
      gateGroups.forEach(({ beacon, t, idx }) => {
        beacon.rotation.y += dt * 1.4;
        beacon.position.y = 12.6 + Math.sin(now * 0.003 + idx) * 0.35;
        const d = Math.abs(sim.t - t);
        if (d < nearestDist) {
          nearestDist = d;
          nearestIdx = idx;
        }
      });

      if (nearestIdx !== sim.activeIndex && nearestDist < 0.06) {
        sim.activeIndex = nearestIdx;
        onSelectStop(stops[nearestIdx].id);
      }

      // Camera positioning based on cameraMode + gentle user orbit
      if (!dragging) {
        sim.yawOffset = THREE.MathUtils.lerp(sim.yawOffset, 0, dt * 1.2);
        sim.pitchOffset = THREE.MathUtils.lerp(sim.pitchOffset, 0, dt * 1.2);
      }

      let backDist = 13.5;
      let camHeight = 5.4;
      let lookAheadDist = 14;
      if (sim.cameraMode === 'low') {
        backDist = 8.5;
        camHeight = 2.6;
        lookAheadDist = 18;
      } else if (sim.cameraMode === 'aerial') {
        backDist = 24;
        camHeight = 16;
        lookAheadDist = 10;
      }

      const horizontalDir = new THREE.Vector3(carTan.x, 0, carTan.z).normalize();
      const rotatedDir = horizontalDir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), sim.yawOffset);

      camTargetPos
        .copy(carPos)
        .addScaledVector(rotatedDir, -backDist)
        .add(new THREE.Vector3(0, camHeight + sim.pitchOffset * 6, 0));

      camLookTarget
        .copy(carPos)
        .addScaledVector(carTan, lookAheadDist)
        .add(new THREE.Vector3(0, 2.2, 0));

      camera.position.lerp(camTargetPos, 1 - Math.exp(-dt * 6.5));
      camera.lookAt(camLookTarget);

      // Update lightweight DOM HUD refs without React re-renders
      if (speedTextRef.current) {
        const kmh = Math.round(Math.abs(sim.speed) * 1650);
        speedTextRef.current.textContent = `${kmh} km/h`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${(sim.t * 100).toFixed(1)}%`;
      }
      if (sliderRef.current && document.activeElement !== sliderRef.current) {
        sliderRef.current.value = String(Math.round(sim.t * 1000));
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      disposableTextures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [stops]);

  if (webglError) {
    return (
      <div className="notice-banner" style={{ marginTop: 16 }}>
        <span>WebGL 3D acceleration is unavailable in this browser context. Please switch to the Vertical Roadmap View above.</span>
      </div>
    );
  }

  return (
    <div className="realtime-3d-shell">
      <div className="realtime-3d-stage">
        <div ref={mountRef} className="realtime-3d-canvas-host" />

        {/* Top 3D Telemetry HUD */}
        <div className="hud-top-bar">
          <div className="hud-chip hud-chip--live">
            <Navigation size={14} />
            <span>{stops[activeIndex]?.stopNumber} • {stops[activeIndex]?.shortLabel}</span>
          </div>

          <div className="hud-top-actions">
            <div className="hud-chip">
              <Gauge size={14} />
              <span ref={speedTextRef}>0 km/h</span>
            </div>

            <button
              type="button"
              className={`hud-btn ${isCruising ? 'is-active' : ''}`}
              onClick={() => setIsCruising((p) => !p)}
            >
              {isCruising ? <Pause size={14} /> : <Play size={14} />}
              <span>{isCruising ? 'Auto-Cruise: ON' : 'Auto-Cruise: OFF'}</span>
            </button>

            <button
              type="button"
              className="hud-btn"
              onClick={() =>
                setCameraMode((prev) =>
                  prev === 'chase' ? 'low' : prev === 'low' ? 'aerial' : 'chase'
                )
              }
            >
              <Camera size={14} />
              <span>
                Cam: {cameraMode === 'chase' ? '3D Chase' : cameraMode === 'low' ? 'Low Racer' : 'Aerial 3D'}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom 3D Driving Controls & Stop Waypoints */}
        <div className="hud-bottom-bar">
          <div className="hud-progress-track">
            <div ref={progressBarRef} className="hud-progress-fill" style={{ width: '7%' }} />
          </div>

          <div className="hud-controls-row">
            <div className="hud-drive-pads">
              <button
                type="button"
                className="hud-btn"
                onPointerDown={() => {
                  simRef.current.manualDrive = -1;
                  simRef.current.targetT = null;
                }}
                onPointerUp={() => {
                  simRef.current.manualDrive = 0;
                }}
                onPointerLeave={() => {
                  simRef.current.manualDrive = 0;
                }}
                title="Hold or press S / Down Arrow to reverse"
              >
                <Rewind size={14} />
                <span>Rev (S)</span>
              </button>

              <button
                type="button"
                className="hud-btn hud-btn--primary"
                onPointerDown={() => {
                  simRef.current.manualDrive = 1;
                  simRef.current.targetT = null;
                }}
                onPointerUp={() => {
                  simRef.current.manualDrive = 0;
                }}
                onPointerLeave={() => {
                  simRef.current.manualDrive = 0;
                }}
                title="Hold or press W / Up Arrow to drive forward"
              >
                <FastForward size={14} />
                <span>Drive (W)</span>
              </button>
            </div>

            <input
              ref={sliderRef}
              type="range"
              min="20"
              max="960"
              defaultValue="70"
              aria-label="Road position scrub slider"
              className="hud-road-slider"
              onChange={(e) => {
                simRef.current.t = Number(e.target.value) / 1000;
                simRef.current.targetT = null;
                simRef.current.isCruising = false;
                setIsCruising(false);
              }}
            />

            <div className="hud-stop-nav">
              <button
                type="button"
                className="hud-btn"
                onClick={() => driveToStopIndex(activeIndex - 1)}
                disabled={activeIndex <= 0}
                aria-label="Previous stop"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                className="hud-btn"
                onClick={() => driveToStopIndex(activeIndex + 1)}
                disabled={activeIndex >= stops.length - 1}
                aria-label="Next stop"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          <div className="hud-waypoints-row">
            {stops.map((stop, idx) => (
              <button
                key={stop.id}
                type="button"
                className={`hud-waypoint-pill ${activeStopId === stop.id ? 'is-active' : ''}`}
                onClick={() => driveToStopIndex(idx)}
              >
                <span>{idx + 1}. {stop.shortLabel}</span>
              </button>
            ))}
          </div>

          <div className="hud-hint-line">
            <Compass size={12} />
            <span>Drag scene to look around • Click any 3D highway gate or pill to drive there • W / S keys to drive</span>
          </div>
        </div>
      </div>
    </div>
  );
}
