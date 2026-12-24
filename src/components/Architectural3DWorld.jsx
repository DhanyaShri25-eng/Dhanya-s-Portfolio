import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const CORRIDOR_LABELS = [
  { z: -29, num: '02', label: 'ABOUT', sub: 'HOME & BACKGROUND' },
  { z: -73, num: '03', label: 'SCHOOL', sub: "MOTHER'S MATRICULATION" },
  { z: -118, num: '04', label: 'COLLEGE', sub: 'NANDHA ENGINEERING' },
  { z: -163, num: '05', label: 'SKILLS', sub: 'TECHNICAL TOOLKIT' },
  { z: -208, num: '06', label: 'PROJECTS', sub: 'APPLIED BUILDS' },
  { z: -253, num: '07', label: 'ACHIEVEMENTS', sub: 'VERIFIED MILESTONES' },
  { z: -298, num: '08', label: 'HORIZON', sub: 'CAREER VISION' },
  { z: -343, num: '09', label: 'CONTACT', sub: 'GET IN TOUCH' },
];

/**
 * Creates bold architectural extruded 3D letter meshes from vector shapes
 * so monumental plaza typography renders with zero external font dependencies.
 */
function createLetterGeometry(char) {
  const s = new THREE.Shape();
  const h = 4.6;
  const t = 0.88; // stroke thickness

  if (char === 'D') {
    s.moveTo(0, 0);
    s.lineTo(2.1, 0);
    s.quadraticCurveTo(3.4, 0, 3.4, h / 2);
    s.quadraticCurveTo(3.4, h, 2.1, h);
    s.lineTo(0, h);
    s.closePath();

    const hole = new THREE.Path();
    hole.moveTo(t, t);
    hole.lineTo(1.95, t);
    hole.quadraticCurveTo(2.5, t, 2.5, h / 2);
    hole.quadraticCurveTo(2.5, h - t, 1.95, h - t);
    hole.lineTo(t, h - t);
    hole.closePath();
    s.holes.push(hole);
  } else if (char === 'H') {
    s.moveTo(0, 0);
    s.lineTo(t, 0);
    s.lineTo(t, h / 2 - t / 2);
    s.lineTo(3.2 - t, h / 2 - t / 2);
    s.lineTo(3.2 - t, 0);
    s.lineTo(3.2, 0);
    s.lineTo(3.2, h);
    s.lineTo(3.2 - t, h);
    s.lineTo(3.2 - t, h / 2 + t / 2);
    s.lineTo(t, h / 2 + t / 2);
    s.lineTo(t, h);
    s.lineTo(0, h);
    s.closePath();
  } else if (char === 'A') {
    s.moveTo(0, 0);
    s.lineTo(0.95, 0);
    s.lineTo(1.25, 1.1);
    s.lineTo(2.35, 1.1);
    s.lineTo(2.65, 0);
    s.lineTo(3.6, 0);
    s.lineTo(2.3, h);
    s.lineTo(1.3, h);
    s.closePath();

    const hole = new THREE.Path();
    hole.moveTo(1.45, 1.95);
    hole.lineTo(2.15, 1.95);
    hole.lineTo(1.8, 3.45);
    hole.closePath();
    s.holes.push(hole);
  } else if (char === 'N') {
    s.moveTo(0, 0);
    s.lineTo(t, 0);
    s.lineTo(t, 2.7);
    s.lineTo(2.45, 0);
    s.lineTo(3.35, 0);
    s.lineTo(3.35, h);
    s.lineTo(3.35 - t, h);
    s.lineTo(3.35 - t, 1.9);
    s.lineTo(0.9, h);
    s.lineTo(0, h);
    s.closePath();
  } else if (char === 'Y') {
    s.moveTo(1.2, 0);
    s.lineTo(2.1, 0);
    s.lineTo(2.1, 2.05);
    s.lineTo(3.3, h);
    s.lineTo(2.32, h);
    s.lineTo(1.65, 3.05);
    s.lineTo(0.98, h);
    s.lineTo(0, h);
    s.lineTo(1.2, 2.05);
    s.closePath();
  } else if (char === 'S') {
    s.moveTo(0.15, 0.25);
    s.lineTo(2.85, 0.25);
    s.quadraticCurveTo(3.25, 0.25, 3.25, 0.9);
    s.lineTo(3.25, 2.1);
    s.quadraticCurveTo(3.25, 2.65, 2.55, 2.65);
    s.lineTo(1.05, 2.65);
    s.lineTo(1.05, 3.72);
    s.lineTo(3.1, 3.72);
    s.lineTo(3.1, h);
    s.lineTo(0.55, h);
    s.quadraticCurveTo(0.15, h, 0.15, 3.95);
    s.lineTo(0.15, 2.45);
    s.quadraticCurveTo(0.15, 1.85, 0.85, 1.85);
    s.lineTo(2.35, 1.85);
    s.lineTo(2.35, 1.08);
    s.lineTo(0.15, 1.08);
    s.closePath();
  } else if (char === 'R') {
    s.moveTo(0, 0);
    s.lineTo(t, 0);
    s.lineTo(t, 1.95);
    s.lineTo(1.65, 1.95);
    s.lineTo(2.55, 0);
    s.lineTo(3.5, 0);
    s.lineTo(2.5, 2.1);
    s.quadraticCurveTo(3.3, 2.4, 3.3, 3.35);
    s.quadraticCurveTo(3.3, h, 2.15, h);
    s.lineTo(0, h);
    s.closePath();

    const hole = new THREE.Path();
    hole.moveTo(t, 2.78);
    hole.lineTo(1.95, 2.78);
    hole.quadraticCurveTo(2.4, 2.78, 2.4, 3.32);
    hole.quadraticCurveTo(2.4, h - t, 1.95, h - t);
    hole.lineTo(t, h - t);
    hole.closePath();
    s.holes.push(hole);
  } else if (char === 'I') {
    s.moveTo(0, 0);
    s.lineTo(1.05, 0);
    s.lineTo(1.05, h);
    s.lineTo(0, h);
    s.closePath();
  } else if (char === 'C') {
    s.moveTo(1.2, 0);
    s.lineTo(3.2, 0);
    s.lineTo(3.2, t);
    s.lineTo(1.3, t);
    s.quadraticCurveTo(t, t, t, h / 2);
    s.quadraticCurveTo(t, h - t, 1.3, h - t);
    s.lineTo(3.2, h - t);
    s.lineTo(3.2, h);
    s.lineTo(1.2, h);
    s.quadraticCurveTo(0, h, 0, h / 2);
    s.quadraticCurveTo(0, 0, 1.2, 0);
    s.closePath();
  } else if (char === '.') {
    s.absarc(0.36, 0.28, 0.27, 0, Math.PI * 2, false);
    s.closePath();
  }

  return new THREE.ExtrudeGeometry(s, {
    depth: 1.35,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2,
    curveSegments: 24,
  });
}

function getCharWidth(char) {
  if (char === '.') return 0.72;
  if (char === 'I') return 1.1;
  if (char === 'A' || char === 'D' || char === 'R' || char === 'Y') return 3.5;
  return 3.3;
}

function createNameBoardTexture(num, label, sub, maxAniso = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 440;
  const ctx = canvas.getContext('2d');

  // Deep architectural charcoal-navy plaque base
  ctx.fillStyle = '#0d1829';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle top-to-bottom sheen
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.16)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Elegant hairline inner champagne border
  ctx.strokeStyle = 'rgba(217, 190, 147, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  // Corner accent ticks
  ctx.strokeStyle = '#d9be93';
  ctx.lineWidth = 8;
  const c = 42;
  const pad = 24;
  [
    [pad, pad, 1, 1],
    [canvas.width - pad, pad, -1, 1],
    [pad, canvas.height - pad, 1, -1],
    [canvas.width - pad, canvas.height - pad, -1, -1],
  ].forEach(([x, y, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(x, y + dy * c);
    ctx.lineTo(x, y);
    ctx.lineTo(x + dx * c, y);
    ctx.stroke();
  });

  // Top chapter index & subtle subtitle
  ctx.fillStyle = '#d9be93';
  ctx.font = '700 42px "Plus Jakarta Sans", "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${num}  •  ${sub}`, canvas.width / 2, 118);

  // Main spaced architectural board title
  ctx.fillStyle = '#f8fafc';
  const fontSize = label.length > 9 ? 116 : 138;
  ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", "Outfit", sans-serif`;
  const spaced = label.split('').join(' ');
  ctx.fillText(spaced, canvas.width / 2, 278);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createSkyTexture(isNight) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (isNight) {
    // Deep starry night sky with subtle twilight horizon
    grad.addColorStop(0.0, '#060b18');
    grad.addColorStop(0.24, '#0f172e');
    grad.addColorStop(0.4, '#1e2749');
    grad.addColorStop(0.48, '#3d3457');
    grad.addColorStop(0.52, '#5c465c');
    grad.addColorStop(0.6, '#1c243d');
    grad.addColorStop(1.0, '#0a101f');
  } else {
    // Bright, airy daytime pastel sky
    grad.addColorStop(0.0, '#cfe0f2');
    grad.addColorStop(0.28, '#dce7f4');
    grad.addColorStop(0.45, '#eaeaf4');
    grad.addColorStop(0.51, '#f4e6de');
    grad.addColorStop(0.58, '#e3e9f2');
    grad.addColorStop(1.0, '#d5dee9');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  if (isNight) {
    for (let i = 0; i < 110; i += 1) {
      const sx = (Math.sin(i * 127.1) * 0.5 + 0.5) * 512;
      const sy = (Math.sin(i * 311.7) * 0.5 + 0.5) * 195;
      const sr = 0.6 + (i % 3) * 0.5;
      ctx.fillStyle = `rgba(248, 250, 255, ${0.4 + (i % 5) * 0.12})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlazaTileTexture(isNight) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = isNight ? '#1c263b' : '#cdd6e2';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = isNight ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(120, 180);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates procedural high-detail surface maps (skin micro-grain, realistic iris/sclera eyes,
 * natural hair strands, woven cotton dress & silk scarf, and plush puppy fur) for lifelike
 * handcrafted collectible-toy realism without external asset dependencies.
 */
function createCollectibleDollTextures() {
  const textures = [];

  // 1. Realistic warm skin texture with subtle micro-grain & soft cheek blush
  const skinCanvas = document.createElement('canvas');
  skinCanvas.width = 256;
  skinCanvas.height = 256;
  const sCtx = skinCanvas.getContext('2d');
  sCtx.fillStyle = '#d8a382';
  sCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3200; i += 1) {
    const x = (Math.sin(i * 78.233) * 0.5 + 0.5) * 256;
    const y = (Math.sin(i * 19.913) * 0.5 + 0.5) * 256;
    sCtx.fillStyle = i % 2 === 0 ? 'rgba(255, 224, 200, 0.06)' : 'rgba(150, 95, 68, 0.05)';
    sCtx.fillRect(x, y, 1.5, 1.5);
  }
  const skinTex = new THREE.CanvasTexture(skinCanvas);
  skinTex.colorSpace = THREE.SRGBColorSpace;
  textures.push(skinTex);

  // 2. Detailed realistic human eye texture (sclera, dark-brown iris fibers, pupil)
  const eyeCanvas = document.createElement('canvas');
  eyeCanvas.width = 256;
  eyeCanvas.height = 256;
  const eCtx = eyeCanvas.getContext('2d');
  eCtx.fillStyle = '#f6f4f2';
  eCtx.fillRect(0, 0, 256, 256);
  // Subtle sclera shading
  const scleraGrad = eCtx.createRadialGradient(128, 128, 40, 128, 128, 128);
  scleraGrad.addColorStop(0, 'rgba(255,255,255,0)');
  scleraGrad.addColorStop(1, 'rgba(190,175,175,0.35)');
  eCtx.fillStyle = scleraGrad;
  eCtx.fillRect(0, 0, 256, 256);
  // Iris
  const irisGrad = eCtx.createRadialGradient(128, 128, 14, 128, 128, 56);
  irisGrad.addColorStop(0, '#120c0a');
  irisGrad.addColorStop(0.45, '#3b2419');
  irisGrad.addColorStop(0.85, '#24150e');
  irisGrad.addColorStop(1, '#120b08');
  eCtx.fillStyle = irisGrad;
  eCtx.beginPath();
  eCtx.arc(128, 128, 56, 0, Math.PI * 2);
  eCtx.fill();
  // Fine radial iris fibers
  for (let a = 0; a < 48; a += 1) {
    const ang = (a / 48) * Math.PI * 2;
    eCtx.strokeStyle = 'rgba(120, 82, 58, 0.35)';
    eCtx.lineWidth = 1.5;
    eCtx.beginPath();
    eCtx.moveTo(128 + Math.cos(ang) * 20, 128 + Math.sin(ang) * 20);
    eCtx.lineTo(128 + Math.cos(ang) * 52, 128 + Math.sin(ang) * 52);
    eCtx.stroke();
  }
  // Deep pupil + tiny natural catchlight
  eCtx.fillStyle = '#070709';
  eCtx.beginPath();
  eCtx.arc(128, 128, 24, 0, Math.PI * 2);
  eCtx.fill();
  eCtx.fillStyle = 'rgba(255,255,255,0.88)';
  eCtx.beginPath();
  eCtx.arc(142, 114, 7, 0, Math.PI * 2);
  eCtx.fill();
  const eyeTex = new THREE.CanvasTexture(eyeCanvas);
  eyeTex.colorSpace = THREE.SRGBColorSpace;
  textures.push(eyeTex);

  // 3. Natural hair strand color + bump texture
  const hairCanvas = document.createElement('canvas');
  hairCanvas.width = 256;
  hairCanvas.height = 256;
  const hCtx = hairCanvas.getContext('2d');
  hCtx.fillStyle = '#171413';
  hCtx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 2) {
    const lum = 18 + Math.floor((Math.sin(x * 0.7) * 0.5 + 0.5) * 22);
    hCtx.fillStyle = `rgb(${lum + 4}, ${lum + 1}, ${lum})`;
    hCtx.fillRect(x, 0, 1, 256);
  }
  const hairTex = new THREE.CanvasTexture(hairCanvas);
  hairTex.wrapS = THREE.RepeatWrapping;
  hairTex.wrapT = THREE.RepeatWrapping;
  hairTex.repeat.set(3, 2);
  hairTex.colorSpace = THREE.SRGBColorSpace;
  textures.push(hairTex);

  // 4. Finely woven cotton dress texture & soft silk pink scarf texture
  const makeFabricTex = (baseHex, lineLight, lineDark) => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 128; i += 3) {
      ctx.fillStyle = lineLight;
      ctx.fillRect(i, 0, 1, 128);
      ctx.fillStyle = lineDark;
      ctx.fillRect(0, i, 128, 1);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(6, 6);
    t.colorSpace = THREE.SRGBColorSpace;
    textures.push(t);
    return t;
  };
  const dressTex = makeFabricTex('#f8f5f2', 'rgba(255,255,255,0.35)', 'rgba(180,170,165,0.08)');
  const scarfTex = makeFabricTex('#ec97af', 'rgba(255,220,232,0.28)', 'rgba(170,70,100,0.09)');

  // 5. Soft plush white puppy fur texture + bump map
  const furCanvas = document.createElement('canvas');
  furCanvas.width = 256;
  furCanvas.height = 256;
  const fCtx = furCanvas.getContext('2d');
  fCtx.fillStyle = '#f8f6f1';
  fCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2400; i += 1) {
    const fx = (Math.sin(i * 41.3) * 0.5 + 0.5) * 256;
    const fy = (Math.sin(i * 97.7) * 0.5 + 0.5) * 256;
    fCtx.strokeStyle = i % 3 === 0 ? 'rgba(255,255,255,0.75)' : 'rgba(216,204,190,0.35)';
    fCtx.lineWidth = 1.2;
    fCtx.beginPath();
    fCtx.moveTo(fx, fy);
    fCtx.lineTo(fx + (Math.sin(i) * 2), fy + 6);
    fCtx.stroke();
  }
  const furTex = new THREE.CanvasTexture(furCanvas);
  furTex.wrapS = THREE.RepeatWrapping;
  furTex.wrapT = THREE.RepeatWrapping;
  furTex.repeat.set(3, 3);
  furTex.colorSpace = THREE.SRGBColorSpace;
  textures.push(furTex);

  return { skinTex, eyeTex, hairTex, dressTex, scarfTex, furTex, textures };
}

function createPomeranianDog(dollTex) {
  const dog = new THREE.Group();

  // Velvety plush fur materials with realistic sheen (no plastic look)
  const whiteFur = new THREE.MeshPhysicalMaterial({
    map: dollTex.furTex,
    bumpMap: dollTex.furTex,
    bumpScale: 0.018,
    color: 0xfbf9f5,
    roughness: 0.88,
    sheen: 0.9,
    sheenRoughness: 0.65,
    sheenColor: new THREE.Color(0xffffff),
  });
  const warmCreamFur = new THREE.MeshPhysicalMaterial({
    map: dollTex.furTex,
    bumpMap: dollTex.furTex,
    bumpScale: 0.015,
    color: 0xe6d2b8,
    roughness: 0.88,
    sheen: 0.75,
  });
  const eyeGlossMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b0d12,
    roughness: 0.06,
    clearcoat: 0.95,
  });
  const noseMat = new THREE.MeshStandardMaterial({
    color: 0x16161a,
    roughness: 0.35,
    metalness: 0.05,
  });
  const tongueMat = new THREE.MeshStandardMaterial({ color: 0xe9839a, roughness: 0.45 });
  const pawPadMat = new THREE.MeshStandardMaterial({ color: 0xc9a384, roughness: 0.7 });

  const bodyGroup = new THREE.Group();
  dog.add(bodyGroup);

  // Natural puppy torso proportions with soft plush fur volume
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.42, 14, 24), whiteFur);
  torso.rotation.x = Math.PI / 2;
  torso.scale.set(0.96, 1.0, 0.92);
  torso.position.set(0, 0.48, 0.04);
  bodyGroup.add(torso);

  // Soft chest & shoulder fur puffs for natural fluffy silhouette
  const chestPuff = new THREE.Mesh(new THREE.SphereGeometry(0.255, 22, 18), whiteFur);
  chestPuff.scale.set(0.96, 0.98, 0.9);
  chestPuff.position.set(0, 0.54, -0.22);
  bodyGroup.add(chestPuff);

  // Subtle layered fluff tufts around chest & haunches
  [
    [-0.14, 0.52, -0.3],
    [0.14, 0.52, -0.3],
    [0, 0.45, -0.34],
    [-0.16, 0.5, 0.22],
    [0.16, 0.5, 0.22],
  ].forEach(([tx, ty, tz]) => {
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), whiteFur);
    tuft.position.set(tx, ty, tz);
    bodyGroup.add(tuft);
  });

  // Realistic Fluffy Puppy Head (natural proportions, soft cheek fur)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.78, -0.34);
  bodyGroup.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.245, 24, 22), whiteFur);
  head.scale.set(1.02, 0.96, 1.0);
  headGroup.add(head);

  // Fluffy cheek puffs preserving its cute expression
  [-0.15, 0.15].forEach((cx) => {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 12), whiteFur);
    cheek.position.set(cx, -0.04, -0.08);
    headGroup.add(cheek);
  });

  // Soft natural puppy muzzle
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.095, 18, 16), whiteFur);
  snout.scale.set(1.05, 0.84, 1.15);
  snout.position.set(0, -0.06, -0.21);
  headGroup.add(snout);

  // Small realistic textured black nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.033, 14, 12), noseMat);
  nose.scale.set(1.25, 0.88, 0.9);
  nose.position.set(0, -0.028, -0.31);
  headGroup.add(nose);

  const tongue = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.026, 6, 10), tongueMat);
  tongue.rotation.x = 0.52;
  tongue.position.set(0, -0.105, -0.265);
  headGroup.add(tongue);

  // Realistic glossy black puppy eyes (natural size, subtle lid rim, no cartoon dots)
  [-0.092, 0.092].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.034, 16, 14), eyeGlossMat);
    eye.position.set(ex, 0.028, -0.222);
    headGroup.add(eye);
  });

  // Natural furred upright puppy ears
  const makeEar = (side) => {
    const earGroup = new THREE.Group();
    earGroup.position.set(side * 0.145, 0.2, 0.01);
    earGroup.rotation.z = side * -0.22;

    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.082, 0.18, 14), whiteFur);
    outer.position.y = 0.075;
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.046, 0.11, 12), warmCreamFur);
    inner.position.set(0, 0.055, -0.025);

    earGroup.add(outer, inner);
    headGroup.add(earGroup);
    return earGroup;
  };
  const leftEar = makeEar(-1);
  const rightEar = makeEar(1);

  // Fluffy Plume Tail
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, 0.62, 0.34);
  const tailBase = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 14), whiteFur);
  tailBase.position.set(0, 0.09, -0.05);
  const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 14), whiteFur);
  tailTip.position.set(0, 0.2, -0.15);
  tailGroup.add(tailBase, tailTip);
  bodyGroup.add(tailGroup);

  // 4 Natural Proportioned Fluffy Legs with Tiny Sculpted Paws
  const makeLeg = (lx, lz) => {
    const upper = new THREE.Group();
    upper.position.set(lx, 0.33, lz);

    const upperMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.1, 10, 14), whiteFur);
    upperMesh.position.y = -0.085;
    upper.add(upperMesh);

    const lower = new THREE.Group();
    lower.position.set(0, -0.16, 0);
    upper.add(lower);

    const lowerMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.08, 10, 14), whiteFur);
    lowerMesh.position.y = -0.065;

    const pawMesh = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 12), whiteFur);
    pawMesh.scale.set(1.05, 0.68, 1.25);
    pawMesh.position.set(0, -0.145, -0.02);

    const pad = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), pawPadMat);
    pad.scale.set(1.0, 0.35, 1.1);
    pad.position.set(0, -0.165, -0.02);

    lower.add(lowerMesh, pawMesh, pad);
    dog.add(upper);
    return { upper, lower };
  };

  const flLeg = makeLeg(-0.14, -0.18);
  const frLeg = makeLeg(0.14, -0.18);
  const blLeg = makeLeg(-0.14, 0.2);
  const brLeg = makeLeg(0.14, 0.2);

  // Neat pink collar + gold charm ring
  const collarMat = new THREE.MeshStandardMaterial({ color: 0xe37c9c, roughness: 0.48 });
  const collarGoldMat = new THREE.MeshStandardMaterial({
    color: 0xe5c165,
    roughness: 0.24,
    metalness: 0.78,
  });
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.026, 10, 26), collarMat);
  collar.rotation.x = Math.PI / 2 - 0.32;
  collar.position.set(0, 0.64, -0.24);
  bodyGroup.add(collar);

  const collarAnchor = new THREE.Object3D();
  collarAnchor.position.set(0, 0.74, -0.17);
  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 8, 14), collarGoldMat);
  collarRing.rotation.y = Math.PI / 2;
  collarAnchor.add(collarRing);
  bodyGroup.add(collarAnchor);

  return {
    group: dog,
    bodyGroup,
    headGroup,
    leftEar,
    rightEar,
    tailGroup,
    collarAnchor,
    flLeg,
    frLeg,
    blLeg,
    brLeg,
  };
}

/**
 * Creates a lifelike, finely crafted 3D fashion-doll figurine resembling Dhanya:
 * natural human proportions, realistic skin grain, detailed iris/sclera eyes,
 * black round glasses, center-parted natural hair strands, white tailored dress,
 * draped pink scarf, and white shoes.
 */
function createDhanyaCandleStatue(dollTex) {
  const root = new THREE.Group();

  // Natural matte-velvet skin (avoids plastic shine)
  const skinMat = new THREE.MeshPhysicalMaterial({
    map: dollTex.skinTex,
    roughness: 0.64,
    metalness: 0.0,
    sheen: 0.32,
    sheenRoughness: 0.75,
    sheenColor: new THREE.Color(0xffe2cc),
    clearcoat: 0.04,
  });
  // Silky natural hair strand material
  const hairMat = new THREE.MeshPhysicalMaterial({
    map: dollTex.hairTex,
    bumpMap: dollTex.hairTex,
    bumpScale: 0.014,
    color: 0x1e1a18,
    roughness: 0.48,
    sheen: 0.65,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color(0x524640),
  });
  // Finely woven white cotton dress
  const dressMat = new THREE.MeshPhysicalMaterial({
    map: dollTex.dressTex,
    bumpMap: dollTex.dressTex,
    bumpScale: 0.008,
    color: 0xfaf7f4,
    roughness: 0.82,
    sheen: 0.45,
    sheenRoughness: 0.7,
  });
  // Soft woven pink scarf
  const scarfMat = new THREE.MeshPhysicalMaterial({
    map: dollTex.scarfTex,
    bumpMap: dollTex.scarfTex,
    bumpScale: 0.007,
    color: 0xef9ab2,
    roughness: 0.72,
    sheen: 0.6,
    sheenRoughness: 0.55,
  });
  const eyeMat = new THREE.MeshPhysicalMaterial({
    map: dollTex.eyeTex,
    roughness: 0.08,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe6bf65,
    roughness: 0.25,
    metalness: 0.8,
  });
  const glassesMat = new THREE.MeshStandardMaterial({
    color: 0x141418,
    roughness: 0.28,
    metalness: 0.55,
  });
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8f4ff,
    roughness: 0.05,
    transparent: true,
    opacity: 0.18,
  });
  const lipMat = new THREE.MeshStandardMaterial({ color: 0xb66967, roughness: 0.52 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.48 });
  const soleMat = new THREE.MeshStandardMaterial({ color: 0xe2dcd4, roughness: 0.68 });

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Pelvis & Torso Group (natural 1:7.5 fashion-doll proportions, hip y = 1.04)
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 1.04, 0);
  bodyPivot.add(torsoGroup);

  // Finely tailored white dress (LatheGeometry with subtle waist cinch & natural skirt flare)
  const dressProfile = [
    new THREE.Vector2(0.0, -0.26),
    new THREE.Vector2(0.24, -0.26),
    new THREE.Vector2(0.2, -0.04),
    new THREE.Vector2(0.14, 0.14),
    new THREE.Vector2(0.165, 0.38),
    new THREE.Vector2(0.175, 0.54),
    new THREE.Vector2(0.07, 0.6),
    new THREE.Vector2(0.0, 0.6),
  ];
  const dressGeo = new THREE.LatheGeometry(dressProfile, 32);
  const dressMesh = new THREE.Mesh(dressGeo, dressMat);
  dressMesh.scale.set(1.12, 1.0, 0.76);
  torsoGroup.add(dressMesh);

  // Subtle stitched waist seam & collar trim
  const waistTrim = new THREE.Mesh(new THREE.TorusGeometry(0.144, 0.008, 8, 28), dressMat);
  waistTrim.rotation.x = Math.PI / 2;
  waistTrim.scale.set(1.12, 0.76, 1.0);
  waistTrim.position.set(0, 0.14, 0);
  torsoGroup.add(waistTrim);

  // Crafted draped pink scarf across shoulders & chest
  const sashShape = new THREE.Shape();
  sashShape.moveTo(-0.17, 0.59);
  sashShape.quadraticCurveTo(-0.03, 0.32, 0.18, 0.13);
  sashShape.lineTo(0.21, 0.21);
  sashShape.quadraticCurveTo(0.03, 0.39, -0.11, 0.6);
  sashShape.closePath();
  const sashGeo = new THREE.ExtrudeGeometry(sashShape, {
    depth: 0.02,
    bevelEnabled: true,
    bevelThickness: 0.007,
    bevelSize: 0.007,
    bevelSegments: 2,
    curveSegments: 18,
  });
  const frontSash = new THREE.Mesh(sashGeo, scarfMat);
  frontSash.position.set(0, 0, -0.15);
  torsoGroup.add(frontSash);

  // Flowing back scarf tails
  const makeScarfTail = (xPos) => {
    const tailPivot = new THREE.Group();
    tailPivot.position.set(xPos, 0.57, 0.11);
    const tailMesh = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.58, 0.02), scarfMat);
    tailMesh.position.set(0, -0.28, 0.02);
    tailPivot.add(tailMesh);
    torsoGroup.add(tailPivot);
    return tailPivot;
  };
  const dupattaLeftTail = makeScarfTail(-0.145);
  const dupattaRightTail = makeScarfTail(0.145);

  // Delicate gold chain
  const goldChain = new THREE.Mesh(new THREE.TorusGeometry(0.074, 0.0055, 8, 22), goldMat);
  goldChain.rotation.x = Math.PI / 2 - 0.32;
  goldChain.position.set(0, 0.58, -0.02);
  torsoGroup.add(goldChain);

  // Natural Neck & Lifelike Fashion-Doll Head
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, 0.15, 16), skinMat);
  neck.position.set(0, 0.64, 0);
  torsoGroup.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.86, 0);
  torsoGroup.add(headGroup);

  // Sculpted natural oval head with gentle jawline
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.175, 28, 24), skinMat);
  head.scale.set(0.92, 1.08, 0.96);
  headGroup.add(head);

  // Sculpted natural nose
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.048, 10), skinMat);
  nose.rotation.x = -Math.PI * 0.42;
  nose.position.set(0, -0.01, -0.168);
  headGroup.add(nose);

  // Natural soft lips
  const upperLip = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.005, 8, 14, Math.PI), lipMat);
  upperLip.rotation.z = Math.PI;
  upperLip.position.set(0, -0.068, -0.154);
  headGroup.add(upperLip);

  // Detailed Realistic Eyes (iris/pupil/sclera texture rotated to face -Z) + Natural Eyebrows
  [-0.056, 0.056].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 18, 16), eyeMat);
    eye.rotation.y = Math.PI / 2;
    eye.position.set(ex, 0.02, -0.152);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.007, 0.008), hairMat);
    brow.position.set(ex, 0.056, -0.156);
    brow.rotation.z = ex < 0 ? 0.08 : -0.08;

    headGroup.add(eye, brow);
  });

  // Small gold stud earrings
  [-0.162, 0.162].forEach((earX) => {
    const stud = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 10), goldMat);
    stud.position.set(earX, -0.028, -0.01);
    headGroup.add(stud);
  });

  // Exact Black Round Glasses
  const rimGeo = new THREE.TorusGeometry(0.044, 0.0048, 8, 26);
  const lensGeo = new THREE.CircleGeometry(0.042, 22);
  [-0.058, 0.058].forEach((gx) => {
    const rim = new THREE.Mesh(rimGeo, glassesMat);
    rim.position.set(gx, 0.02, -0.182);
    const lens = new THREE.Mesh(lensGeo, lensMat);
    lens.rotation.y = Math.PI;
    lens.position.set(gx, 0.02, -0.181);
    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.005, 0.15), glassesMat);
    temple.position.set(gx < 0 ? -0.108 : 0.108, 0.024, -0.11);
    headGroup.add(rim, lens, temple);
  });
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.005, 0.005), glassesMat);
  bridge.position.set(0, 0.024, -0.184);
  headGroup.add(bridge);

  // Natural Center-Parted Dark Hair with Layered Strands
  const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.184, 28, 24), hairMat);
  hairCrown.scale.set(0.95, 1.09, 1.01);
  hairCrown.position.set(0, 0.025, 0.024);
  headGroup.add(hairCrown);

  // Natural parted front waves framing temples
  [-1, 1].forEach((side) => {
    const wave = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.16, 10, 14), hairMat);
    wave.position.set(side * 0.145, -0.01, -0.055);
    wave.rotation.z = side * -0.16;
    wave.rotation.x = -0.1;
    headGroup.add(wave);
  });

  // Layered flowing long back hair
  const hairBackGroup = new THREE.Group();
  hairBackGroup.position.set(0, -0.01, 0.125);
  const hairLayerMain = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.44, 14, 22), hairMat);
  hairLayerMain.scale.set(1.2, 1.0, 0.52);
  hairLayerMain.position.set(0, -0.26, 0.02);
  hairBackGroup.add(hairLayerMain);
  headGroup.add(hairBackGroup);

  // Realistic Fashion-Doll Arms
  const makeArm = (side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.21, 0.52, 0);
    shoulder.rotation.z = side * 0.18;

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.17, 10, 16), dressMat);
    sleeve.position.y = -0.11;
    shoulder.add(sleeve);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.23, 0);
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.034, 0.17, 10, 16), skinMat);
    forearm.position.y = -0.11;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), skinMat);
    hand.scale.set(0.85, 1.15, 0.78);
    hand.position.y = -0.23;
    elbow.add(forearm, hand);

    torsoGroup.add(shoulder);
    return { shoulder, elbow, hand };
  };

  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Leash handle loop & anchor in her right hand
  const leashGripAnchor = new THREE.Object3D();
  leashGripAnchor.position.set(0, -0.24, -0.02);
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x7d5d3f, roughness: 0.45 });
  const leashHandle = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.009, 8, 16), handleMat);
  leashHandle.rotation.y = Math.PI / 2;
  leashGripAnchor.add(leashHandle);
  rightArm.elbow.add(leashGripAnchor);

  rightArm.shoulder.rotation.x = 0.42;
  rightArm.shoulder.rotation.z = 0.22;
  rightArm.elbow.rotation.x = 0.68;
  leftArm.elbow.rotation.x = 0.45;

  // Articulated 2-Segment Running Legs with Tailored White Trousers & White Shoes
  const makeHumanLeg = (hipX) => {
    const upper = new THREE.Group();
    upper.position.set(hipX, 1.04, 0);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.36, 10, 16), dressMat);
    thigh.position.y = -0.25;
    upper.add(thigh);

    const lower = new THREE.Group();
    lower.position.set(0, -0.5, 0);
    upper.add(lower);

    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.34, 10, 16), dressMat);
    shin.position.y = -0.23;

    const ankle = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.036, 0.06, 12), skinMat);
    ankle.position.y = -0.45;

    const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.054, 0.12, 8, 14), shoeMat);
    shoe.rotation.x = Math.PI / 2;
    shoe.scale.set(1.0, 1.0, 0.74);
    shoe.position.set(0, -0.49, -0.04);

    const sole = new THREE.Mesh(new THREE.CapsuleGeometry(0.057, 0.125, 6, 14), soleMat);
    sole.rotation.x = Math.PI / 2;
    sole.scale.set(1.0, 1.0, 0.32);
    sole.position.set(0, -0.52, -0.04);

    lower.add(shin, ankle, shoe, sole);
    bodyPivot.add(upper);
    return { upper, lower };
  };

  const leftLeg = makeHumanLeg(-0.095);
  const rightLeg = makeHumanLeg(0.095);

  return {
    root,
    bodyPivot,
    torsoGroup,
    headGroup,
    hairBackGroup,
    dupattaLeftTail,
    dupattaRightTail,
    leftArm,
    rightArm,
    leashGripAnchor,
    leftLeg,
    rightLeg,
  };
}

export default function Architectural3DWorld({ depthRef, zoneLabelRef, isNight = false }) {
  const hostRef = useRef(null);
  const themeUpdaterRef = useRef(null);
  const initialNightRef = useRef(isNight);

  useEffect(() => {
    if (themeUpdaterRef.current) {
      themeUpdaterRef.current(isNight);
    }
  }, [isNight]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return undefined;

    let cleanupFn;
    try {
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          powerPreference: 'high-performance',
        });
      } catch {
        return undefined;
      }

    const startNight = initialNightRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(startNight ? 0x0f172a : 0xdbe3ee, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(startNight ? 0x162038 : 0xdce4ef, 0.0068);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.3, 520);
    camera.position.set(0, 3.0, 26);

    // Day / Night Adaptive Architectural Lighting
    const ambientLight = new THREE.AmbientLight(startNight ? 0x94add9 : 0xf8fafc, startNight ? 0.65 : 1.08);
    scene.add(ambientLight);
    const sunLight = new THREE.DirectionalLight(startNight ? 0xc2d6ff : 0xfff7ed, startNight ? 0.92 : 1.32);
    sunLight.position.set(18, startNight ? 24 : 34, 28);
    scene.add(sunLight);

    const coolFill = new THREE.DirectionalLight(startNight ? 0x627eb5 : 0xd8e2f0, startNight ? 0.65 : 0.72);
    coolFill.position.set(-22, 16, -20);
    scene.add(coolFill);

    // Seamless full-horizon sky dome (Day & Night textures pre-built for instant transition)
    const daySkyTex = createSkyTexture(false);
    const nightSkyTex = createSkyTexture(true);
    const skyGeo = new THREE.SphereGeometry(420, 28, 20);
    const skyMat = new THREE.MeshBasicMaterial({
      map: startNight ? nightSkyTex : daySkyTex,
      side: THREE.BackSide,
      fog: false,
    });
    const skyDome = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyDome);

    // Full-page glossy tiled 3D Plaza & Pathway Floor (Day & Night textures)
    const dayTileTex = createPlazaTileTexture(false);
    const nightTileTex = createPlazaTileTexture(true);
    const floorMat = new THREE.MeshStandardMaterial({
      map: startNight ? nightTileTex : dayTileTex,
      roughness: 0.16,
      metalness: 0.2,
      transparent: true,
      opacity: startNight ? 0.48 : 0.56,
      depthWrite: false,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(600, 900), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -180);
    scene.add(floor);

    // Reflection group underneath floor (y < 0)
    const reflectionGroup = new THREE.Group();
    reflectionGroup.scale.y = -1;
    reflectionGroup.position.y = -0.02;
    scene.add(reflectionGroup);

    // Monumental 3D Letters: DHANYA [PORTAL] SHRI (dark navy in Day <-> bright champagne-pearl in Night)
    const letterMat = new THREE.MeshStandardMaterial({
      color: startNight ? 0xfffaf0 : 0x0c1829,
      roughness: startNight ? 0.24 : 0.42,
      metalness: startNight ? 0.14 : 0.25,
      emissive: startNight ? 0xf4e3c1 : 0x000000,
      emissiveIntensity: startNight ? 0.78 : 0,
    });
    const darkPostMat = new THREE.MeshStandardMaterial({
      color: 0x0d1729,
      roughness: 0.45,
      metalness: 0.22,
    });
    const letterRefMat = new THREE.MeshBasicMaterial({
      color: startNight ? 0xfbeed4 : 0x16263d,
      transparent: true,
      opacity: startNight ? 0.78 : 0.72,
    });

    const placeWord = (word, startX, zPos, gap = 0.65) => {
      let cursorX = startX;
      for (const ch of word) {
        const geo = createLetterGeometry(ch);
        const mesh = new THREE.Mesh(geo, letterMat);
        mesh.position.set(cursorX, 0.02, zPos);
        scene.add(mesh);

        const refMesh = new THREE.Mesh(geo, letterRefMat);
        refMesh.position.set(cursorX, 0.02, zPos);
        reflectionGroup.add(refMesh);

        cursorX += getCharWidth(ch) + gap;
      }
    };

    placeWord('DHANYA', -29.0, -10, 0.65);
    placeWord('SHRI.A.C', 5.2, -10, 0.55);

    // Central Architectural Portal Archway (z = -10)
    const archMat = new THREE.MeshStandardMaterial({
      color: 0xe6eaf0,
      roughness: 0.35,
      metalness: 0.1,
    });
    const champagneGlowMat = new THREE.MeshBasicMaterial({ color: 0xd9be93 });

    // Shared Inverted-U Architectural Arch & Champagne Rim Geometries
    const outerR = 4.25;
    const innerR = 3.35;
    const springH = 4.25;
    const archShape = new THREE.Shape();
    archShape.moveTo(-outerR, 0);
    archShape.lineTo(-innerR, 0);
    archShape.lineTo(-innerR, springH);
    archShape.absarc(0, springH, innerR, Math.PI, 0, true);
    archShape.lineTo(innerR, 0);
    archShape.lineTo(outerR, 0);
    archShape.lineTo(outerR, springH);
    archShape.absarc(0, springH, outerR, 0, Math.PI, false);
    archShape.closePath();

    const archGeo = new THREE.ExtrudeGeometry(archShape, {
      depth: 1.3,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 2,
      curveSegments: 32,
    });
    archGeo.translate(0, 0, -0.65);

    const rimOuterR = 3.38;
    const rimInnerR = 3.25;
    const rimShape = new THREE.Shape();
    rimShape.moveTo(-rimOuterR, 0);
    rimShape.lineTo(-rimInnerR, 0);
    rimShape.lineTo(-rimInnerR, springH);
    rimShape.absarc(0, springH, rimInnerR, Math.PI, 0, true);
    rimShape.lineTo(rimInnerR, 0);
    rimShape.lineTo(rimOuterR, 0);
    rimShape.lineTo(rimOuterR, springH);
    rimShape.absarc(0, springH, rimOuterR, 0, Math.PI, false);
    rimShape.closePath();

    const archRimGeo = new THREE.ExtrudeGeometry(rimShape, {
      depth: 0.14,
      bevelEnabled: false,
      curveSegments: 32,
    });

    const createArchFrame = (zPos, scale = 1, includeReflection = false) => {
      const arch = new THREE.Group();
      arch.position.set(0, 0, zPos);
      arch.scale.setScalar(scale);

      const archMesh = new THREE.Mesh(archGeo, archMat);
      const rimMesh = new THREE.Mesh(archRimGeo, champagneGlowMat);
      rimMesh.position.z = 0.62;

      arch.add(archMesh, rimMesh);
      scene.add(arch);

      if (includeReflection) {
        const refArch = arch.clone();
        refArch.traverse((child) => {
          if (child.isMesh) {
            child.material = new THREE.MeshBasicMaterial({
              color: child.material === champagneGlowMat ? 0xd9be93 : 0x9aa6b8,
              transparent: true,
              opacity: 0.58,
            });
          }
        });
        reflectionGroup.add(refArch);
      }
    };

    createArchFrame(-10, 1.08, true);

    // Animated Inverted-U Slatted Portal Doors inside Central Archway (z = -10)
    // Closed at scroll = 0; smoothly retract open into the portal jambs as user scrolls
    const buildDoorLeaf = (side) => {
      const portalR = innerR * 1.08; // 3.618
      const portalSpringH = springH * 1.08; // 4.59
      const pivot = new THREE.Group();
      pivot.position.set(side * portalR, 0, -9.95);

      const slatMat = new THREE.MeshStandardMaterial({
        color: 0x0c1829,
        roughness: 0.4,
        metalness: 0.25,
      });
      const backingMat = new THREE.MeshStandardMaterial({
        color: 0x152236,
        roughness: 0.6,
        metalness: 0.15,
      });

      // Inverted-U quarter-arch backing leaf
      const leafShape = new THREE.Shape();
      leafShape.moveTo(0, 0);
      leafShape.lineTo(-side * portalR, 0);
      leafShape.lineTo(-side * portalR, portalSpringH + portalR);
      const ARC_STEPS = 20;
      for (let s = 1; s <= ARC_STEPS; s += 1) {
        const t = s / ARC_STEPS;
        const distFromCenter = t * portalR;
        const lx = -side * (portalR - distFromCenter);
        const ly = portalSpringH + Math.sqrt(Math.max(0, portalR * portalR - distFromCenter * distFromCenter));
        leafShape.lineTo(lx, ly);
      }
      leafShape.lineTo(0, 0);
      leafShape.closePath();

      const backingGeo = new THREE.ExtrudeGeometry(leafShape, {
        depth: 0.22,
        bevelEnabled: false,
      });
      backingGeo.translate(0, 0, -0.19);
      const backing = new THREE.Mesh(backingGeo, backingMat);
      pivot.add(backing);

      // Concentric inverted-U curved dark-blue architectural ribs inside the door
      const centerLocalX = -side * portalR;
      const RIB_STEPS = 14;
      for (let i = 0; i < 9; i += 1) {
        const r = 0.4 + i * 0.38;
        const rIn = r - 0.08;
        const rOut = r + 0.08;
        const ribShape = new THREE.Shape();

        ribShape.moveTo(centerLocalX + side * rOut, 0);
        for (let s = 0; s <= RIB_STEPS; s += 1) {
          const theta = (s / RIB_STEPS) * (Math.PI / 2);
          ribShape.lineTo(
            centerLocalX + side * rOut * Math.cos(theta),
            portalSpringH + rOut * Math.sin(theta)
          );
        }
        for (let s = RIB_STEPS; s >= 0; s -= 1) {
          const theta = (s / RIB_STEPS) * (Math.PI / 2);
          ribShape.lineTo(
            centerLocalX + side * rIn * Math.cos(theta),
            portalSpringH + rIn * Math.sin(theta)
          );
        }
        ribShape.lineTo(centerLocalX + side * rIn, 0);
        ribShape.closePath();

        const ribGeo = new THREE.ExtrudeGeometry(ribShape, {
          depth: 0.36,
          bevelEnabled: false,
        });
        ribGeo.translate(0, 0, -0.1);
        pivot.add(new THREE.Mesh(ribGeo, slatMat));
      }

      // Subtle champagne edge strip along center meeting seam
      const centerH = portalSpringH + portalR - 0.06;
      const seamStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, centerH, 0.4),
        champagneGlowMat
      );
      seamStrip.position.set(-side * (portalR - 0.05), centerH / 2, 0.09);
      pivot.add(seamStrip);

      return pivot;
    };

    const leftDoor = buildDoorLeaf(-1);
    const rightDoor = buildDoorLeaf(1);
    scene.add(leftDoor, rightDoor);

    const refLeftDoor = leftDoor.clone();
    const refRightDoor = rightDoor.clone();
    [refLeftDoor, refRightDoor].forEach((refDoor) => {
      refDoor.traverse((child) => {
        if (child.isMesh) {
          child.material = new THREE.MeshBasicMaterial({
            color: child.material === champagneGlowMat ? 0xd9be93 : 0x16263d,
            transparent: true,
            opacity: 0.62,
          });
        }
      });
      reflectionGroup.add(refDoor);
    });

    // Repeating Inverted-U Corridor Arches + Curved Dark-Blue Inverted-U Ribs (z = -18 to z = -386)
    const finOuterR = 5.85;
    const finInnerR = 5.45;
    const finSpringH = 5.44;
    const finArchShape = new THREE.Shape();
    finArchShape.moveTo(-finOuterR, 0);
    finArchShape.lineTo(-finInnerR, 0);
    finArchShape.lineTo(-finInnerR, finSpringH);
    finArchShape.absarc(0, finSpringH, finInnerR, Math.PI, 0, true);
    finArchShape.lineTo(finInnerR, 0);
    finArchShape.lineTo(finOuterR, 0);
    finArchShape.lineTo(finOuterR, finSpringH);
    finArchShape.absarc(0, finSpringH, finOuterR, 0, Math.PI, false);
    finArchShape.closePath();

    const finArchGeo = new THREE.ExtrudeGeometry(finArchShape, {
      depth: 0.28,
      bevelEnabled: false,
      curveSegments: 24,
    });
    finArchGeo.translate(0, 0, -0.14);

    const finMat = new THREE.MeshStandardMaterial({
      color: 0x0d1828,
      roughness: 0.45,
      metalness: 0.2,
    });

    for (let z = -20; z >= -386; z -= 15) {
      createArchFrame(z, 1.28, false);
    }

    for (let z = -18; z >= -386; z -= 2.8) {
      const finArch = new THREE.Mesh(finArchGeo, finMat);
      finArch.position.set(0, 0, z);
      scene.add(finArch);
    }

    // Continuous 3D Pathway Border Strips & Light Bollards from foreground (+24) all the way through corridor (-386)
    const pathwayEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xdce2ea,
      roughness: 0.35,
      metalness: 0.12,
    });
    const leftWalkStrip = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 420), pathwayEdgeMat);
    leftWalkStrip.position.set(-4.0, 0.03, -180);
    const rightWalkStrip = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 420), pathwayEdgeMat);
    rightWalkStrip.position.set(4.0, 0.03, -180);
    scene.add(leftWalkStrip, rightWalkStrip);

    // Corridor pathway bollards (placed only inside the corridor behind the portal, z <= -22)
    const bollardGeo = new THREE.BoxGeometry(0.18, 0.72, 0.18);
    const bollardCapGeo = new THREE.BoxGeometry(0.2, 0.18, 0.2);
    for (let z = -22; z >= -366; z -= 8) {
      if (CORRIDOR_LABELS.some((b) => Math.abs(b.z - z) < 3.2)) {
        continue;
      }
      [-3.7, 3.7].forEach((bx) => {
        const post = new THREE.Mesh(bollardGeo, darkPostMat);
        post.position.set(bx, 0.36, z);
        const cap = new THREE.Mesh(bollardCapGeo, champagneGlowMat);
        cap.position.set(bx, 0.78, z);
        scene.add(post, cap);
      });
    }

    // Architectural Street Lights lining the frontside of the road (Plaza approach z = 15, 5, -4)
    const lampCapMat = new THREE.MeshStandardMaterial({
      color: 0x0f1a2b,
      roughness: 0.38,
      metalness: 0.3,
    });
    const lampBulbMat = new THREE.MeshBasicMaterial({ color: startNight ? 0xfff4d2 : 0x94a3b8 });
    const lampHaloMat = new THREE.MeshBasicMaterial({
      color: 0xffe7ad,
      transparent: true,
      opacity: startNight ? 0.16 : 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const lampHaloSphereMat = new THREE.MeshBasicMaterial({
      color: 0xfff1c9,
      transparent: true,
      opacity: startNight ? 0.38 : 0,
      depthWrite: false,
    });
    const lampRefBulbMat = new THREE.MeshBasicMaterial({
      color: 0xffe7ad,
      transparent: true,
      opacity: startNight ? 0.36 : 0,
    });
    const lampGlowMeshes = [];

    const createStreetLight = (side, zPos) => {
      const lamp = new THREE.Group();
      lamp.position.set(side * 4.55, 0, zPos);

      // Stepped architectural base
      const baseFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.24, 14), lampCapMat);
      baseFoot.position.y = 0.12;
      const baseCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.34, 12), lampCapMat);
      baseCollar.position.y = 0.41;

      // Tapered vertical pole
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 4.15, 12), lampCapMat);
      pole.position.y = 2.55;

      // Subtle champagne ring accent near top
      const neckRing = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.08, 12), champagneGlowMat);
      neckRing.position.y = 4.48;

      // Curved/angled inward cantilever arm over the road
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.046, 1.05, 10), lampCapMat);
      arm.position.set(-side * 0.46, 4.65, 0);
      arm.rotation.z = side * (Math.PI / 2 - 0.14);

      // Modern luminaire head + glowing warm bulb
      const headHousing = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.28), lampCapMat);
      headHousing.position.set(-side * 0.96, 4.74, 0);

      const headTrim = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.03, 0.3), champagneGlowMat);
      headTrim.position.set(-side * 0.96, 4.7, 0);

      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 0.2), lampBulbMat);
      bulb.position.set(-side * 0.96, 4.66, 0);

      const bulbHalo = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), lampHaloSphereMat);
      bulbHalo.position.set(-side * 0.96, 4.62, 0);
      bulbHalo.visible = startNight;

      // Soft downward atmospheric light cone (visible only at night)
      const lightCone = new THREE.Mesh(new THREE.ConeGeometry(1.15, 3.6, 16, 1, true), lampHaloMat);
      lightCone.position.set(-side * 0.96, 2.82, 0);
      lightCone.visible = startNight;

      lampGlowMeshes.push(bulbHalo, lightCone);

      lamp.add(
        baseFoot,
        baseCollar,
        pole,
        neckRing,
        arm,
        headHousing,
        headTrim,
        bulb,
        bulbHalo,
        lightCone
      );
      scene.add(lamp);

      // Floor reflection mirroring the full street light (base, pole, arm, head, trim & bulb)
      const refLamp = new THREE.Group();
      refLamp.position.set(side * 4.55, 0, zPos);
      const refMat = new THREE.MeshBasicMaterial({
        color: 0x16263d,
        transparent: true,
        opacity: 0.56,
      });
      const refTrimMat = new THREE.MeshBasicMaterial({
        color: 0xd9be93,
        transparent: true,
        opacity: 0.56,
      });
      const refUnlitBulbMat = new THREE.MeshBasicMaterial({
        color: 0x94a3b8,
        transparent: true,
        opacity: 0.45,
      });

      const refBaseFoot = new THREE.Mesh(baseFoot.geometry, refMat);
      refBaseFoot.position.copy(baseFoot.position);
      const refBaseCollar = new THREE.Mesh(baseCollar.geometry, refMat);
      refBaseCollar.position.copy(baseCollar.position);
      const refPole = new THREE.Mesh(pole.geometry, refMat);
      refPole.position.copy(pole.position);
      const refNeckRing = new THREE.Mesh(neckRing.geometry, refTrimMat);
      refNeckRing.position.copy(neckRing.position);
      const refArm = new THREE.Mesh(arm.geometry, refMat);
      refArm.position.copy(arm.position);
      refArm.rotation.copy(arm.rotation);
      const refHeadHousing = new THREE.Mesh(headHousing.geometry, refMat);
      refHeadHousing.position.copy(headHousing.position);
      const refHeadTrim = new THREE.Mesh(headTrim.geometry, refTrimMat);
      refHeadTrim.position.copy(headTrim.position);
      const refBulb = new THREE.Mesh(bulb.geometry, refUnlitBulbMat);
      refBulb.position.copy(bulb.position);

      refLamp.add(
        refBaseFoot,
        refBaseCollar,
        refPole,
        refNeckRing,
        refArm,
        refHeadHousing,
        refHeadTrim,
        refBulb
      );
      reflectionGroup.add(refLamp);
    };

    [15, 5, -4].forEach((lz) => {
      createStreetLight(-1, lz);
      createStreetLight(1, lz);
    });

    // Warm streetlights illumination over the frontside road + soft corridor escort glow
    const frontLampLightLeft = new THREE.PointLight(0xffe4b5, 2.0, 22, 1.5);
    frontLampLightLeft.position.set(-3.5, 4.4, 10);
    const frontLampLightRight = new THREE.PointLight(0xffe4b5, 2.0, 22, 1.5);
    frontLampLightRight.position.set(3.5, 4.4, 0);
    const escortLampLight = new THREE.PointLight(0xffe8c2, 1.2, 16, 1.5);
    escortLampLight.position.set(-1.6, 4.2, -13);
    const letterGlowLeft = new THREE.PointLight(0xfff0d4, startNight ? 2.4 : 0, 28, 1.3);
    letterGlowLeft.position.set(-17, 2.8, -4);
    const letterGlowRight = new THREE.PointLight(0xfff0d4, startNight ? 2.4 : 0, 28, 1.3);
    letterGlowRight.position.set(17, 2.8, -4);
    scene.add(frontLampLightLeft, frontLampLightRight, escortLampLight, letterGlowLeft, letterGlowRight);

    // Standing Architectural Name Boards cleanly positioned inside the walkway bay clear of pillars
    const dollTex = createCollectibleDollTextures();
    const disposableTextures = [dayTileTex, nightTileTex, daySkyTex, nightSkyTex, ...dollTex.textures];
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4);
    const pedBaseGeo = new THREE.BoxGeometry(2.1, 0.14, 0.44);
    const postGeo = new THREE.BoxGeometry(0.09, 1.1, 0.09);
    const frameGeo = new THREE.BoxGeometry(2.55, 0.92, 0.14);
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0xe2e7ee,
      roughness: 0.35,
      metalness: 0.14,
    });
    const trimBarGeo = new THREE.BoxGeometry(2.59, 0.055, 0.16);
    const boardFaceGeo = new THREE.PlaneGeometry(2.38, 0.76);

    CORRIDOR_LABELS.forEach(({ z, num, label, sub }, idx) => {
      const side = idx % 2 === 0 ? -1 : 1;
      const standGroup = new THREE.Group();
      standGroup.position.set(side * 3.05, 0, z);
      standGroup.rotation.y = side > 0 ? -0.42 : 0.42;

      const pedBase = new THREE.Mesh(pedBaseGeo, darkPostMat);
      pedBase.position.y = 0.07;

      const leftLeg = new THREE.Mesh(postGeo, darkPostMat);
      leftLeg.position.set(-0.82, 0.6, 0);
      const rightLeg = new THREE.Mesh(postGeo, darkPostMat);
      rightLeg.position.set(0.82, 0.6, 0);

      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.y = 1.54;

      const topTrim = new THREE.Mesh(trimBarGeo, champagneGlowMat);
      topTrim.position.y = 2.02;
      const bottomTrim = new THREE.Mesh(trimBarGeo, champagneGlowMat);
      bottomTrim.position.y = 1.06;

      const tex = createNameBoardTexture(num, label, sub, maxAniso);
      disposableTextures.push(tex);
      const faceFront = new THREE.Mesh(
        boardFaceGeo,
        new THREE.MeshBasicMaterial({ map: tex })
      );
      faceFront.position.set(0, 1.54, 0.076);

      const faceBack = new THREE.Mesh(
        boardFaceGeo,
        new THREE.MeshBasicMaterial({ map: tex })
      );
      faceBack.rotation.y = Math.PI;
      faceBack.position.set(0, 1.54, -0.076);

      standGroup.add(pedBase, leftLeg, rightLeg, frame, topTrim, bottomTrim, faceFront, faceBack);
      scene.add(standGroup);
    });

    // Lifelike Fashion Doll (Dhanya) + Fluffy White Puppy Toy running side-by-side on a leash
    const dog = createPomeranianDog(dollTex);
    dog.group.scale.setScalar(0.74);
    dog.group.position.set(-1.07, 0, -14.22);
    scene.add(dog.group);

    const statue = createDhanyaCandleStatue(dollTex);
    statue.root.position.set(-1.85, 0, -13.8);
    scene.add(statue.root);

    // Pre-allocated 10-segment 3D Leash Rope connecting statue's right hand to dog's collar
    const ROPE_SEGMENTS = 10;
    const ropeMat = new THREE.MeshStandardMaterial({
      color: 0xa67c52,
      roughness: 0.5,
      metalness: 0.08,
    });
    const ropeGeo = new THREE.CylinderGeometry(0.014, 0.014, 1, 8);
    const ropeMeshes = [];
    for (let i = 0; i < ROPE_SEGMENTS; i += 1) {
      const seg = new THREE.Mesh(ropeGeo, ropeMat);
      scene.add(seg);
      ropeMeshes.push(seg);
    }
    const ropeStart = new THREE.Vector3();
    const ropeEnd = new THREE.Vector3();
    const ropeMid = new THREE.Vector3();
    const ropePtA = new THREE.Vector3();
    const ropePtB = new THREE.Vector3();
    const ropeDir = new THREE.Vector3();
    const upAxis = new THREE.Vector3(0, 1, 0);

    // Ground contact shadow discs pinned on the floor beneath the statue and dog
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x1e293b,
      transparent: true,
      opacity: 0.22,
    });
    const girlShadowDisc = new THREE.Mesh(new THREE.CircleGeometry(0.46, 24), shadowMat);
    girlShadowDisc.rotation.x = -Math.PI / 2;
    girlShadowDisc.position.set(-1.85, 0.025, -13.8);
    const dogShadowDisc = new THREE.Mesh(new THREE.CircleGeometry(0.32, 20), shadowMat);
    dogShadowDisc.rotation.x = -Math.PI / 2;
    dogShadowDisc.position.set(-1.07, 0.025, -14.22);
    scene.add(girlShadowDisc, dogShadowDisc);

    // Light 3D atmospheric snowfall drifting gently inside the plaza and corridor
    const snowCanvas = document.createElement('canvas');
    snowCanvas.width = 32;
    snowCanvas.height = 32;
    const sCtx = snowCanvas.getContext('2d');
    const sGrad = sCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    sGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    sGrad.addColorStop(0.55, 'rgba(241, 245, 255, 0.55)');
    sGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 32, 32);
    const snowTex = new THREE.CanvasTexture(snowCanvas);
    disposableTextures.push(snowTex);

    const SNOW_COUNT = 220;
    const snowPositions = new Float32Array(SNOW_COUNT * 3);
    const snowSpeeds = new Float32Array(SNOW_COUNT);
    const snowPhases = new Float32Array(SNOW_COUNT);
    for (let i = 0; i < SNOW_COUNT; i += 1) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 32;
      snowPositions[i * 3 + 1] = Math.random() * 14;
      snowPositions[i * 3 + 2] = 6 - Math.random() * 44;
      snowSpeeds[i] = 0.8 + Math.random() * 1.1;
      snowPhases[i] = Math.random() * Math.PI * 2;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
    const snowMat = new THREE.PointsMaterial({
      map: snowTex,
      size: 0.24,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const snowPoints = new THREE.Points(snowGeo, snowMat);
    scene.add(snowPoints);

    // Theme updater so Day/Night swaps cleanly without reconstructing the 3D scene
    const applySceneTheme = (night) => {
      renderer.setClearColor(night ? 0x0f172a : 0xdbe3ee, 1);
      scene.fog.color.setHex(night ? 0x162038 : 0xdce4ef);

      ambientLight.color.setHex(night ? 0x94add9 : 0xf8fafc);
      ambientLight.intensity = night ? 0.65 : 1.08;
      sunLight.color.setHex(night ? 0xc2d6ff : 0xfff7ed);
      sunLight.intensity = night ? 0.92 : 1.32;
      sunLight.position.y = night ? 24 : 34;
      coolFill.color.setHex(night ? 0x627eb5 : 0xd8e2f0);
      coolFill.intensity = night ? 0.65 : 0.72;

      skyMat.map = night ? nightSkyTex : daySkyTex;
      skyMat.needsUpdate = true;

      floorMat.map = night ? nightTileTex : dayTileTex;
      floorMat.opacity = night ? 0.48 : 0.56;
      floorMat.needsUpdate = true;

      letterMat.color.setHex(night ? 0xfffaf0 : 0x0c1829);
      letterMat.roughness = night ? 0.24 : 0.42;
      letterMat.metalness = night ? 0.14 : 0.25;
      letterMat.emissive.setHex(night ? 0xf4e3c1 : 0x000000);
      letterMat.emissiveIntensity = night ? 0.78 : 0;
      letterRefMat.color.setHex(night ? 0xfbeed4 : 0x16263d);
      letterRefMat.opacity = night ? 0.78 : 0.72;

      lampBulbMat.color.setHex(night ? 0xfff4d2 : 0x94a3b8);
      lampHaloMat.opacity = night ? 0.16 : 0;
      lampHaloSphereMat.opacity = night ? 0.38 : 0;
      lampRefBulbMat.opacity = night ? 0.65 : 0;
      lampGlowMeshes.forEach((m) => {
        m.visible = night;
      });
      frontLampLightLeft.intensity = night ? 3.8 : 0;
      frontLampLightRight.intensity = night ? 3.8 : 0;
      escortLampLight.intensity = night ? 2.2 : 0;
      letterGlowLeft.intensity = night ? 2.4 : 0;
      letterGlowRight.intensity = night ? 2.4 : 0;
    };

    themeUpdaterRef.current = applySceneTheme;
    applySceneTheme(startNight);

    // Mouse Parallax & Scroll Tracking (Zero React re-renders, damped for silky motion)
    let targetProgress = 0;
    let currentProgress = 0;
    let mouseX = 0;
    let mouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let lastScrollTime = 0;
    let lastScrollDir = 1; // 1 = forward (-Z), -1 = backward (+Z)
    let duoYaw = 0;
    let girlX = -1.85;
    let duoZ = -13.8;
    let runPhase = 0;
    let dogRunPhase = 0.5;
    let runActivity = 0;
    let walkActivity = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const nextTarget = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const delta = nextTarget - targetProgress;
      if (Math.abs(delta) > 0.00001) {
        lastScrollDir = delta > 0 ? 1 : -1;
        lastScrollTime = performance.now();
      }
      targetProgress = nextTarget;
    };

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    const zones = [
      { maxM: 25, name: 'Plaza' },
      { maxM: 68, name: 'About' },
      { maxM: 112, name: 'School Journey' },
      { maxM: 156, name: 'College Journey' },
      { maxM: 200, name: 'Skills' },
      { maxM: 244, name: 'Projects' },
      { maxM: 288, name: 'Achievements' },
      { maxM: 330, name: 'Horizon' },
      { maxM: 360, name: 'Contact' },
    ];

    let animId = 0;
    let prevTime = performance.now();

    const animate = (now) => {
      animId = requestAnimationFrame(animate);
      if (document.hidden) {
        prevTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      currentProgress += (targetProgress - currentProgress) * (1 - Math.exp(-dt * 7.8));
      const mouseEase = 1 - Math.exp(-dt * 8.5);
      smoothMouseX += (mouseX - smoothMouseX) * mouseEase;
      smoothMouseY += (mouseY - smoothMouseY) * mouseEase;

      // Camera glides from Plaza (z = 26) smoothly through the Portal and Corridor to z = -334
      const camZ = 26 - currentProgress * 360;
      const camY = 3.0 + Math.sin(currentProgress * Math.PI) * 0.35 - smoothMouseY * 0.35;
      const camX = smoothMouseX * 1.15;

      camera.position.set(camX, camY, camZ);
      camera.lookAt(smoothMouseX * 0.4, 2.55 - smoothMouseY * 0.2, camZ - 26);
      skyDome.position.set(camX, 0, camZ);
      escortLampLight.position.set(-1.5, 4.2, Math.min(-12, camZ - 10));

      // Open the central slatted portal doors smoothly as the user starts scrolling
      const rawOpen = THREE.MathUtils.clamp(currentProgress / 0.065, 0, 1);
      const openEase = rawOpen * rawOpen * (3 - 2 * rawOpen);
      const doorScaleX = Math.max(0.02, 1 - openEase * 0.94);
      leftDoor.scale.x = doorScaleX;
      rightDoor.scale.x = doorScaleX;
      refLeftDoor.scale.x = doorScaleX;
      refRightDoor.scale.x = doorScaleX;
      leftDoor.visible = openEase < 0.99;
      rightDoor.visible = openEase < 0.99;
      refLeftDoor.visible = openEase < 0.99;
      refRightDoor.visible = openEase < 0.99;

      // Scroll & cursor-driven locomotion + stop-to-read behavior:
      // - While scrolling (up or down): doll & dog run forward/backward along the side of the path.
      // - When stopped at a milestone: doll & dog walk over to the stop's board/writings and look at them.
      const baseRunZ = Math.min(-13.8, camZ - 11.2);
      const scrollDelta = targetProgress - currentProgress;
      const absDelta = Math.abs(scrollDelta);
      const recentlyScrolled = now - lastScrollTime < 140;
      const isScrolling = absDelta > 0.00018 || (recentlyScrolled && absDelta > 0.00003);

      if (absDelta > 0.00012) {
        lastScrollDir = scrollDelta > 0 ? 1 : -1;
      }

      let nearestIdx = -1;
      let minBoardDist = Infinity;
      CORRIDOR_LABELS.forEach((b, idx) => {
        const d = Math.abs(b.z - baseRunZ);
        if (d < minBoardDist) {
          minBoardDist = d;
          nearestIdx = idx;
        }
      });

      const inspectingStop =
        !isScrolling && currentProgress > 0.035 && nearestIdx >= 0 && minBoardDist < 26;
      const activeBoard = inspectingStop ? CORRIDOR_LABELS[nearestIdx] : null;
      const activeBoardSide = inspectingStop ? (nearestIdx % 2 === 0 ? -1 : 1) : -1;
      const boardX = activeBoardSide * 3.05;
      const boardZ = activeBoard ? activeBoard.z : baseRunZ;

      const targetGirlX = inspectingStop
        ? activeBoardSide * 1.48
        : -1.85 + THREE.MathUtils.clamp(smoothMouseX * 0.42, -0.22, 0.45);
      const targetDuoZ = inspectingStop
        ? THREE.MathUtils.clamp(boardZ + 1.85, camZ - 15.0, camZ - 7.8)
        : baseRunZ;

      const posEase = 1 - Math.exp(-dt * (inspectingStop ? 4.8 : 7.8));
      const prevGirlX = girlX;
      girlX += (targetGirlX - girlX) * posEase;
      duoZ += (targetDuoZ - duoZ) * posEase;

      const distToTarget = Math.hypot(targetGirlX - girlX, targetDuoZ - duoZ);
      const isWalkingToStop = inspectingStop && distToTarget > 0.14;

      const targetRunActivity = isScrolling
        ? THREE.MathUtils.clamp(0.45 + absDelta * 360, 0.45, 1)
        : 0;
      runActivity += (targetRunActivity - runActivity) * (1 - Math.exp(-dt * (isScrolling ? 10 : 9)));
      if (runActivity < 0.003 && !isScrolling) {
        runActivity = 0;
      }

      const targetWalkActivity = isWalkingToStop ? 0.5 : 0;
      walkActivity += (targetWalkActivity - walkActivity) * (1 - Math.exp(-dt * 8.5));
      if (walkActivity < 0.003 && !isWalkingToStop) {
        walkActivity = 0;
      }

      const motionActivity = Math.max(runActivity, walkActivity);
      const lateralBank = THREE.MathUtils.clamp((prevGirlX - girlX) * 2.0, -0.12, 0.12) * motionActivity;

      // Turn toward scroll direction when running, walking direction when approaching stop, or board when reading
      let targetYaw = lastScrollDir >= 0 ? 0 : Math.PI;
      if (isWalkingToStop) {
        targetYaw = Math.atan2(-(targetGirlX - girlX), -(targetDuoZ - duoZ));
      } else if (inspectingStop) {
        targetYaw = Math.atan2(-(boardX - girlX), -(boardZ - duoZ));
      }

      let yawDiff = targetYaw - duoYaw;
      while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
      while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
      duoYaw += yawDiff * (1 - Math.exp(-dt * 10));

      if (motionActivity > 0.001) {
        const speedBoost = isScrolling
          ? THREE.MathUtils.clamp(Math.abs(scrollDelta) * 280, 0.35, 1.9)
          : 0.25;
        runPhase += dt * (7.2 + speedBoost * 5.6) * motionActivity;
        dogRunPhase += dt * (9.2 + speedBoost * 6.8) * motionActivity;
      }

      // 1) Statue realistic human running/walking leg & arm gait
      const applyHumanLeg = (leg, phase) => {
        const swing = Math.sin(phase);
        const kneeBend = Math.max(0, -Math.cos(phase) * 0.68 + Math.max(0, swing) * 0.45);
        leg.upper.rotation.x = swing * 0.72 * motionActivity;
        leg.lower.rotation.x = -kneeBend * motionActivity;
      };

      applyHumanLeg(statue.leftLeg, runPhase);
      applyHumanLeg(statue.rightLeg, runPhase + Math.PI);

      // Left arm swings naturally opposite left leg; right arm holds leash steadily with slight stride swing
      statue.leftArm.shoulder.rotation.x = Math.sin(runPhase + Math.PI) * 0.54 * motionActivity;
      statue.leftArm.elbow.rotation.x = 0.55 + Math.max(0, Math.sin(runPhase + Math.PI)) * 0.38 * motionActivity;
      statue.rightArm.shoulder.rotation.x = 0.42 + Math.sin(runPhase) * 0.16 * motionActivity;
      statue.rightArm.elbow.rotation.x = 0.68 + Math.max(0, Math.sin(runPhase)) * 0.12 * motionActivity;

      const statueBounce = Math.abs(Math.sin(runPhase)) * 0.11 * motionActivity;
      statue.root.position.set(girlX, 0, duoZ);
      statue.root.rotation.y = duoYaw;
      statue.bodyPivot.position.y = statueBounce;
      statue.bodyPivot.rotation.z = lateralBank;

      const readingHeadTilt = inspectingStop && !isWalkingToStop ? -0.1 : 0;
      statue.torsoGroup.rotation.x = 0.11 * motionActivity;
      statue.torsoGroup.rotation.y = Math.cos(runPhase) * 0.05 * motionActivity;
      statue.headGroup.rotation.x = -0.07 * motionActivity + readingHeadTilt;
      statue.headGroup.rotation.y = inspectingStop
        ? 0
        : THREE.MathUtils.clamp(smoothMouseX * 0.24, -0.3, 0.3) * (1 - motionActivity * 0.5);
      statue.hairBackGroup.rotation.x = (0.18 + Math.abs(Math.sin(runPhase)) * 0.14) * motionActivity;
      statue.dupattaLeftTail.rotation.x = (0.22 + Math.sin(runPhase) * 0.16) * motionActivity;
      statue.dupattaRightTail.rotation.x = (0.22 + Math.cos(runPhase) * 0.16) * motionActivity;

      girlShadowDisc.position.set(girlX, 0.025, duoZ);
      girlShadowDisc.scale.setScalar(1 - statueBounce * 1.4);

      // 2) Pomeranian dog runs beside her on the path and looks curiously at the stop writings when paused
      const localDogX = inspectingStop ? 0.68 : 0.78;
      const localDogZ = inspectingStop ? -0.25 : -0.44;
      const dogWorldX = girlX + localDogX * Math.cos(duoYaw) + localDogZ * Math.sin(duoYaw);
      const dogWorldZ = duoZ - localDogX * Math.sin(duoYaw) + localDogZ * Math.cos(duoYaw);

      const pFL = dogRunPhase;
      const pFR = dogRunPhase + 0.65;
      const pBL = dogRunPhase + Math.PI + 0.15;
      const pBR = dogRunPhase + Math.PI + 0.8;

      const applyDogLeg = (leg, phase, isFront) => {
        const swing = Math.sin(phase);
        const lift = Math.max(0, Math.cos(phase));
        leg.upper.rotation.x = swing * (isFront ? 0.68 : 0.72) * motionActivity;
        leg.lower.rotation.x = (isFront ? -0.85 : 0.75) * lift * motionActivity;
      };

      applyDogLeg(dog.flLeg, pFL, true);
      applyDogLeg(dog.frLeg, pFR, true);
      applyDogLeg(dog.blLeg, pBL, false);
      applyDogLeg(dog.brLeg, pBR, false);

      const dogBounce = Math.abs(Math.sin(dogRunPhase)) * 0.1 * motionActivity;
      dog.group.position.set(dogWorldX, dogBounce, dogWorldZ);
      dog.group.rotation.y = duoYaw;

      const dogSpinePitch = Math.cos(dogRunPhase) * 0.1 * motionActivity;
      dog.bodyGroup.rotation.x = dogSpinePitch;
      dog.bodyGroup.rotation.z = Math.sin(dogRunPhase * 0.5) * 0.04 * motionActivity;
      dog.headGroup.rotation.x = -dogSpinePitch * 0.65 + (inspectingStop && !isWalkingToStop ? -0.14 : 0);
      dog.headGroup.rotation.z = inspectingStop && !isWalkingToStop ? 0.08 : 0;
      dog.headGroup.rotation.y = inspectingStop
        ? 0
        : THREE.MathUtils.clamp(smoothMouseX * 0.18, -0.22, 0.22) * (1 - motionActivity * 0.5);
      dog.leftEar.rotation.x = -Math.sin(dogRunPhase) * 0.16 * motionActivity;
      dog.rightEar.rotation.x = -Math.sin(dogRunPhase + 0.25) * 0.16 * motionActivity;
      dog.tailGroup.rotation.z = inspectingStop && !isWalkingToStop
        ? Math.sin(now * 0.008) * 0.2
        : Math.sin(dogRunPhase * 1.4) * 0.34 * motionActivity;
      dog.tailGroup.rotation.x = (-0.16 + Math.cos(dogRunPhase) * 0.12) * motionActivity;

      dogShadowDisc.position.set(dogWorldX, 0.025, dogWorldZ);
      dogShadowDisc.scale.setScalar(1 - dogBounce * 1.4);

      // 3) Update curved 3D leash rope segments between her right hand and dog's collar
      statue.root.updateMatrixWorld(true);
      dog.group.updateMatrixWorld(true);
      statue.leashGripAnchor.getWorldPosition(ropeStart);
      dog.collarAnchor.getWorldPosition(ropeEnd);

      ropeMid.addVectors(ropeStart, ropeEnd).multiplyScalar(0.5);
      ropeMid.y -= 0.24 - 0.09 * motionActivity;

      for (let i = 0; i < ROPE_SEGMENTS; i += 1) {
        const t0 = i / ROPE_SEGMENTS;
        const t1 = (i + 1) / ROPE_SEGMENTS;
        const inv0 = 1 - t0;
        const inv1 = 1 - t1;

        ropePtA.set(
          inv0 * inv0 * ropeStart.x + 2 * inv0 * t0 * ropeMid.x + t0 * t0 * ropeEnd.x,
          inv0 * inv0 * ropeStart.y + 2 * inv0 * t0 * ropeMid.y + t0 * t0 * ropeEnd.y,
          inv0 * inv0 * ropeStart.z + 2 * inv0 * t0 * ropeMid.z + t0 * t0 * ropeEnd.z
        );
        ropePtB.set(
          inv1 * inv1 * ropeStart.x + 2 * inv1 * t1 * ropeMid.x + t1 * t1 * ropeEnd.x,
          inv1 * inv1 * ropeStart.y + 2 * inv1 * t1 * ropeMid.y + t1 * t1 * ropeEnd.y,
          inv1 * inv1 * ropeStart.z + 2 * inv1 * t1 * ropeMid.z + t1 * t1 * ropeEnd.z
        );

        ropeDir.subVectors(ropePtB, ropePtA);
        const segLen = Math.max(0.001, ropeDir.length());
        const segMesh = ropeMeshes[i];
        segMesh.position.addVectors(ropePtA, ropePtB).multiplyScalar(0.5);
        segMesh.scale.set(1, segLen, 1);
        segMesh.quaternion.setFromUnitVectors(upAxis, ropeDir.normalize());
      }

      // 4) Update light 3D snowfall volume smoothly around the camera
      const snowAttr = snowGeo.attributes.position;
      const arr = snowAttr.array;
      for (let i = 0; i < SNOW_COUNT; i += 1) {
        const ix = i * 3;
        arr[ix + 1] -= snowSpeeds[i] * dt;
        arr[ix] += Math.sin(now * 0.001 + snowPhases[i]) * 0.28 * dt;

        if (arr[ix + 1] < 0.05) {
          arr[ix + 1] = 13.5 + Math.random() * 1.5;
          arr[ix] = camX + (Math.random() - 0.5) * 32;
        }
        if (arr[ix + 2] > camZ + 4) {
          arr[ix + 2] -= 44;
        } else if (arr[ix + 2] < camZ - 40) {
          arr[ix + 2] += 44;
        }
      }
      snowAttr.needsUpdate = true;

      // Update right-edge vertical depth meter directly via DOM refs
      const meters = Math.round(currentProgress * 360);
      if (depthRef?.current) {
        depthRef.current.textContent = `${String(meters).padStart(3, '0')} / 360 m`;
      }
      if (zoneLabelRef?.current) {
        const zObj = zones.find((z) => meters <= z.maxM) || zones[zones.length - 1];
        zoneLabelRef.current.textContent = zObj.name;
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

      cleanupFn = () => {
        themeUpdaterRef.current = null;
        cancelAnimationFrame(animId);
        window.removeEventListener('scroll', updateScrollTarget);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('resize', onResize);
        disposableTextures.forEach((t) => t.dispose());
        renderer.dispose();
      };
    } catch (err) {
      console.error('Architectural3DWorld initialization error:', err);
      return undefined;
    }

    return cleanupFn;
  }, [depthRef, zoneLabelRef]);

  return <div ref={hostRef} className="arch-3d-canvas" aria-hidden="true" />;
}
