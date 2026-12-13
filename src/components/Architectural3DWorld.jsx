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
    s.moveTo(0, 0);
    s.lineTo(0.95, 0);
    s.lineTo(0.95, 0.95);
    s.lineTo(0, 0.95);
    s.closePath();
  }

  return new THREE.ExtrudeGeometry(s, {
    depth: 1.35,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2,
  });
}

function getCharWidth(char) {
  if (char === '.') return 1.0;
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

function createPlazaTileTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#c5cdd8';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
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

function createPomeranianDog() {
  const dog = new THREE.Group();

  const whiteFur = new THREE.MeshStandardMaterial({ color: 0xfaf7f2, roughness: 0.72 });
  const sandalFur = new THREE.MeshStandardMaterial({ color: 0xd8b17e, roughness: 0.72 });
  const darkFeature = new THREE.MeshStandardMaterial({ color: 0x161b24, roughness: 0.25 });
  const tongueMat = new THREE.MeshStandardMaterial({ color: 0xf199ad, roughness: 0.4 });

  const bodyGroup = new THREE.Group();
  dog.add(bodyGroup);

  // Fluffy white torso + warm sandal saddle on back
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 14), whiteFur);
  torso.scale.set(0.92, 0.88, 1.32);
  torso.position.set(0, 0.52, 0);
  bodyGroup.add(torso);

  const sandalBack = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), sandalFur);
  sandalBack.scale.set(0.9, 0.65, 1.12);
  sandalBack.position.set(0, 0.64, 0.04);
  bodyGroup.add(sandalBack);

  // Signature fluffy Pomeranian chest ruff (white + sandal highlights)
  const ruff = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 14), whiteFur);
  ruff.scale.set(1.05, 0.96, 0.85);
  ruff.position.set(0, 0.62, -0.34);
  bodyGroup.add(ruff);

  // Articulated Head Group for natural gaze stabilization while running
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.84, -0.46);
  bodyGroup.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), whiteFur);
  headGroup.add(head);

  // Sandal crown/cheek patches
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), sandalFur);
  crown.scale.set(1.02, 0.75, 0.9);
  crown.position.set(0, 0.1, 0.01);
  headGroup.add(crown);

  // Cute snout / muzzle
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), whiteFur);
  snout.scale.set(1.0, 0.82, 1.15);
  snout.position.set(0, -0.07, -0.25);
  headGroup.add(snout);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), darkFeature);
  nose.position.set(0, -0.04, -0.36);
  headGroup.add(nose);

  const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 0.07), tongueMat);
  tongue.rotation.x = 0.35;
  tongue.position.set(0, -0.13, -0.31);
  headGroup.add(tongue);

  // Glossy dark eyes
  const eyeGeo = new THREE.SphereGeometry(0.036, 10, 10);
  const leftEye = new THREE.Mesh(eyeGeo, darkFeature);
  leftEye.position.set(-0.1, 0.03, -0.26);
  const rightEye = new THREE.Mesh(eyeGeo, darkFeature);
  rightEye.position.set(0.1, 0.03, -0.26);
  headGroup.add(leftEye, rightEye);

  // Pointed triangular Pomeranian ears (articulated for bounce)
  const earGeo = new THREE.ConeGeometry(0.095, 0.22, 8);
  const leftEar = new THREE.Mesh(earGeo, sandalFur);
  leftEar.position.set(-0.16, 0.25, 0.04);
  leftEar.rotation.z = 0.2;
  const rightEar = new THREE.Mesh(earGeo, sandalFur);
  rightEar.position.set(0.16, 0.25, 0.04);
  rightEar.rotation.z = -0.2;
  headGroup.add(leftEar, rightEar);

  // Fluffy curled-over-the-back tail (sandal base + white plume tip)
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, 0.72, 0.44);
  const tailBase = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), sandalFur);
  tailBase.scale.set(0.95, 1.15, 0.95);
  tailBase.position.set(0, 0.14, -0.08);
  const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), whiteFur);
  tailTip.position.set(0, 0.28, -0.2);
  tailGroup.add(tailBase, tailTip);
  bodyGroup.add(tailGroup);

  // 4 Articulated 2-segment Fluffy Legs (upper + knee/hock + sandal paw)
  const upperLegGeo = new THREE.CylinderGeometry(0.072, 0.058, 0.19, 10);
  const lowerLegGeo = new THREE.CylinderGeometry(0.056, 0.046, 0.17, 10);
  const pawGeo = new THREE.SphereGeometry(0.068, 10, 10);

  const makeLeg = (lx, lz) => {
    const upper = new THREE.Group();
    upper.position.set(lx, 0.36, lz);

    const upperMesh = new THREE.Mesh(upperLegGeo, whiteFur);
    upperMesh.position.y = -0.095;
    upper.add(upperMesh);

    const lower = new THREE.Group();
    lower.position.set(0, -0.18, 0);
    upper.add(lower);

    const lowerMesh = new THREE.Mesh(lowerLegGeo, whiteFur);
    lowerMesh.position.y = -0.085;
    const pawMesh = new THREE.Mesh(pawGeo, sandalFur);
    pawMesh.scale.set(1.0, 0.72, 1.25);
    pawMesh.position.set(0, -0.17, -0.02);
    lower.add(lowerMesh, pawMesh);

    dog.add(upper);
    return { upper, lower };
  };

  const flLeg = makeLeg(-0.18, -0.28);
  const frLeg = makeLeg(0.18, -0.28);
  const blLeg = makeLeg(-0.18, 0.28);
  const brLeg = makeLeg(0.18, 0.28);

  // Cute blush-pink collar + gold leash attachment ring around neck
  const collarMat = new THREE.MeshStandardMaterial({ color: 0xe3849e, roughness: 0.4 });
  const collarGoldMat = new THREE.MeshStandardMaterial({
    color: 0xe2be68,
    roughness: 0.25,
    metalness: 0.7,
  });
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.036, 8, 22), collarMat);
  collar.rotation.x = Math.PI / 2 - 0.35;
  collar.position.set(0, 0.72, -0.32);
  bodyGroup.add(collar);

  const collarAnchor = new THREE.Object3D();
  collarAnchor.position.set(0, 0.85, -0.22);
  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 8, 14), collarGoldMat);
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
 * Creates a sculpted 3D satin candle-wax statue resembling Dhanya
 * (glasses, long dark hair, pastel cream-pink kurta, blush-pink dupatta, subtle gold jewelry)
 * cradling the white & sandal Pomeranian dog in her arms while running with articulated legs.
 */
function createDhanyaCandleStatue(dog) {
  const root = new THREE.Group();

  // Satin candle-wax sculpted materials (warm luminous wax finish)
  const waxSkinMat = new THREE.MeshPhysicalMaterial({
    color: 0xd9a786,
    roughness: 0.36,
    metalness: 0.02,
    clearcoat: 0.32,
    clearcoatRoughness: 0.4,
    emissive: 0x2b170e,
    emissiveIntensity: 0.14,
  });
  const waxHairMat = new THREE.MeshPhysicalMaterial({
    color: 0x1b191e,
    roughness: 0.42,
    clearcoat: 0.25,
    clearcoatRoughness: 0.45,
  });
  const waxKurtaMat = new THREE.MeshPhysicalMaterial({
    color: 0xf7efe9,
    roughness: 0.4,
    clearcoat: 0.25,
    clearcoatRoughness: 0.45,
    emissive: 0x1c1512,
    emissiveIntensity: 0.08,
  });
  const waxDupattaMat = new THREE.MeshPhysicalMaterial({
    color: 0xf1a9ba,
    roughness: 0.38,
    clearcoat: 0.28,
    clearcoatRoughness: 0.4,
    emissive: 0x2c1118,
    emissiveIntensity: 0.12,
  });
  const yokeMat = new THREE.MeshStandardMaterial({
    color: 0xe3849e,
    roughness: 0.42,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe2be68,
    roughness: 0.25,
    metalness: 0.72,
  });
  const glassesMat = new THREE.MeshStandardMaterial({
    color: 0x3b2c2a,
    roughness: 0.28,
    metalness: 0.65,
  });
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2f0ff,
    roughness: 0.08,
    transparent: true,
    opacity: 0.28,
  });
  const darkEyeMat = new THREE.MeshStandardMaterial({ color: 0x14171f, roughness: 0.2 });
  const lipMat = new THREE.MeshStandardMaterial({ color: 0xb86d6b, roughness: 0.4 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45 });
  const soleMat = new THREE.MeshStandardMaterial({ color: 0xd9be93, roughness: 0.6 });

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Pelvis & Torso Group (centered at hip height y = 1.12)
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 1.12, 0);
  bodyPivot.add(torsoGroup);

  // Kurta Torso
  const upperTorso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.185, 0.155, 0.56, 16),
    waxKurtaMat
  );
  upperTorso.scale.set(1.18, 1.0, 0.76);
  upperTorso.position.set(0, 0.3, 0);
  torsoGroup.add(upperTorso);

  // Embroidered pink chest yoke patch (from her photo)
  const yoke = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.18, 0.03), yokeMat);
  yoke.position.set(0, 0.4, -0.125);
  torsoGroup.add(yoke);

  // Flared Kurta Skirt Hem (front & back panels leaving room for leg stride)
  const skirtFront = new THREE.Mesh(
    new THREE.CylinderGeometry(0.165, 0.24, 0.36, 16, 1, false, -Math.PI * 0.45, Math.PI * 0.9),
    waxKurtaMat
  );
  skirtFront.scale.set(1.18, 1, 0.8);
  skirtFront.rotation.y = Math.PI;
  skirtFront.position.set(0, -0.1, 0);
  torsoGroup.add(skirtFront);

  const skirtBack = new THREE.Mesh(
    new THREE.CylinderGeometry(0.165, 0.24, 0.36, 16, 1, false, -Math.PI * 0.45, Math.PI * 0.9),
    waxKurtaMat
  );
  skirtBack.scale.set(1.18, 1, 0.8);
  skirtBack.position.set(0, -0.1, 0);
  torsoGroup.add(skirtBack);

  // Blush-Pink Draped Dupatta over shoulders and across chest
  const chestDrape = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.058, 10, 22, Math.PI * 1.15), waxDupattaMat);
  chestDrape.rotation.z = Math.PI * 0.92;
  chestDrape.rotation.x = 0.45;
  chestDrape.position.set(0, 0.47, -0.04);
  torsoGroup.add(chestDrape);

  const leftShoulderWrap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), waxDupattaMat);
  leftShoulderWrap.scale.set(1.05, 0.75, 1.35);
  leftShoulderWrap.position.set(-0.21, 0.56, 0.01);
  const rightShoulderWrap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), waxDupattaMat);
  rightShoulderWrap.scale.set(1.05, 0.75, 1.35);
  rightShoulderWrap.position.set(0.21, 0.56, 0.01);
  torsoGroup.add(leftShoulderWrap, rightShoulderWrap);

  // Flowing back dupatta tails
  const makeScarfTail = (xPos) => {
    const tailPivot = new THREE.Group();
    tailPivot.position.set(xPos, 0.54, 0.12);
    const tailMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.035), waxDupattaMat);
    tailMesh.position.set(0, -0.3, 0.02);
    tailPivot.add(tailMesh);
    torsoGroup.add(tailPivot);
    return tailPivot;
  };
  const dupattaLeftTail = makeScarfTail(-0.17);
  const dupattaRightTail = makeScarfTail(0.17);

  // Delicate gold chain on neckline
  const goldChain = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.008, 8, 20), goldMat);
  goldChain.rotation.x = Math.PI / 2 - 0.35;
  goldChain.position.set(0, 0.59, -0.04);
  torsoGroup.add(goldChain);

  // Sculpted Neck & Articulated Head
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.072, 0.16, 12), waxSkinMat);
  neck.position.set(0, 0.65, 0);
  torsoGroup.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.86, 0);
  torsoGroup.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.195, 20, 18), waxSkinMat);
  head.scale.set(0.92, 1.08, 0.96);
  headGroup.add(head);

  // Subtle nose bridge
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.065, 8), waxSkinMat);
  nose.rotation.x = -Math.PI * 0.4;
  nose.position.set(0, -0.01, -0.195);
  headGroup.add(nose);

  // Warm soft smile
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.009, 8, 14, Math.PI), lipMat);
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.072, -0.175);
  headGroup.add(smile);

  // Expressive Eyes & Eyebrows
  const eyeGeo = new THREE.SphereGeometry(0.021, 10, 10);
  const browGeo = new THREE.BoxGeometry(0.056, 0.011, 0.014);
  [-0.066, 0.066].forEach((ex) => {
    const eye = new THREE.Mesh(eyeGeo, darkEyeMat);
    eye.position.set(ex, 0.026, -0.174);
    const brow = new THREE.Mesh(browGeo, waxHairMat);
    brow.position.set(ex, 0.066, -0.174);
    brow.rotation.z = ex < 0 ? 0.08 : -0.08;
    headGroup.add(eye, brow);
  });

  // Small gold stud earrings
  [-0.18, 0.18].forEach((earX) => {
    const stud = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), goldMat);
    stud.position.set(earX, -0.03, -0.01);
    headGroup.add(stud);
  });

  // Delicate Wire-Rim Glasses (matching her photo!)
  const rimGeo = new THREE.TorusGeometry(0.048, 0.0065, 8, 22);
  const lensGeo = new THREE.CircleGeometry(0.046, 18);
  [-0.068, 0.068].forEach((gx) => {
    const rim = new THREE.Mesh(rimGeo, glassesMat);
    rim.position.set(gx, 0.024, -0.198);
    const lens = new THREE.Mesh(lensGeo, lensMat);
    lens.rotation.y = Math.PI;
    lens.position.set(gx, 0.024, -0.197);
    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.008, 0.16), glassesMat);
    temple.position.set(gx < 0 ? -0.125 : 0.125, 0.03, -0.12);
    headGroup.add(rim, lens, temple);
  });
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.008, 0.008), glassesMat);
  bridge.position.set(0, 0.03, -0.2);
  headGroup.add(bridge);

  // Sculpted Dark Center-Parted Hair + Flowing Back Hair
  const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.205, 18, 16), waxHairMat);
  hairCrown.scale.set(0.96, 1.08, 1.0);
  hairCrown.position.set(0, 0.03, 0.025);
  headGroup.add(hairCrown);

  const leftBang = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), waxHairMat);
  leftBang.scale.set(0.7, 1.45, 0.9);
  leftBang.position.set(-0.12, 0.05, -0.08);
  leftBang.rotation.z = 0.25;
  const rightBang = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), waxHairMat);
  rightBang.scale.set(0.7, 1.45, 0.9);
  rightBang.position.set(0.12, 0.05, -0.08);
  rightBang.rotation.z = -0.25;
  headGroup.add(leftBang, rightBang);

  const hairBackGroup = new THREE.Group();
  hairBackGroup.position.set(0, -0.02, 0.13);
  const hairPlume = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.105, 0.56, 14), waxHairMat);
  hairPlume.scale.set(1.22, 1, 0.65);
  hairPlume.position.set(0, -0.26, 0.03);
  hairBackGroup.add(hairPlume);
  headGroup.add(hairBackGroup);

  // Articulated Running Arms: Left arm swings naturally, Right arm holds the leash handle
  const makeArm = (side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.25, 0.54, 0);

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.054, 0.28, 12), waxKurtaMat);
    sleeve.position.y = -0.13;
    shoulder.add(sleeve);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.26, 0);
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.036, 0.26, 12), waxSkinMat);
    forearm.position.y = -0.12;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 10), waxSkinMat);
    hand.position.y = -0.26;
    elbow.add(forearm, hand);

    torsoGroup.add(shoulder);
    return { shoulder, elbow, hand };
  };

  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Leash handle loop & anchor in her right hand
  const leashGripAnchor = new THREE.Object3D();
  leashGripAnchor.position.set(0, -0.27, -0.02);
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x8b6b4a, roughness: 0.45 });
  const leashHandle = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.011, 8, 16), handleMat);
  leashHandle.rotation.y = Math.PI / 2;
  leashGripAnchor.add(leashHandle);
  rightArm.elbow.add(leashGripAnchor);

  // Rest pose for right arm holding the leash toward the dog on her right side
  rightArm.shoulder.rotation.x = 0.42;
  rightArm.shoulder.rotation.z = 0.14;
  rightArm.elbow.rotation.x = 0.68;

  leftArm.elbow.rotation.x = 0.55;

  // Articulated 2-Segment Running Legs (Hip -> Thigh -> Knee -> Shin -> Sneaker)
  const makeHumanLeg = (hipX) => {
    const upper = new THREE.Group();
    upper.position.set(hipX, 1.12, 0);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.074, 0.54, 12), waxKurtaMat);
    thigh.position.y = -0.27;
    upper.add(thigh);

    const lower = new THREE.Group();
    lower.position.set(0, -0.54, 0);
    upper.add(lower);

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.052, 0.48, 12), waxKurtaMat);
    shin.position.y = -0.24;

    const ankle = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.044, 0.07, 10), waxSkinMat);
    ankle.position.y = -0.49;

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.075, 0.24), shoeMat);
    shoe.position.set(0, -0.54, -0.04);
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.025, 0.25), soleMat);
    sole.position.set(0, -0.58, -0.04);

    lower.add(shin, ankle, shoe, sole);
    bodyPivot.add(upper);
    return { upper, lower };
  };

  const leftLeg = makeHumanLeg(-0.115);
  const rightLeg = makeHumanLeg(0.115);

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

export default function Architectural3DWorld({ depthRef, zoneLabelRef }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setClearColor(0xcbd3de, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xcbd3de, 0.0072);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.3, 520);
    camera.position.set(0, 3.0, 26);

    // Soft Architectural Lighting
    scene.add(new THREE.AmbientLight(0xf1f5f9, 1.05));
    const sunLight = new THREE.DirectionalLight(0xfff7ed, 1.35);
    sunLight.position.set(18, 36, 28);
    scene.add(sunLight);

    const coolFill = new THREE.DirectionalLight(0xcbd5e1, 0.7);
    coolFill.position.set(-22, 16, -20);
    scene.add(coolFill);

    // Seamless full-horizon sky dome that tracks camera so edges never clip
    const skyGeo = new THREE.SphereGeometry(420, 24, 16);
    const skyMat = new THREE.MeshBasicMaterial({
      color: 0xd5dce6,
      side: THREE.BackSide,
      fog: false,
    });
    const skyDome = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyDome);

    // Full-page glossy tiled 3D Plaza & Pathway Floor (semi-transparent over reflections)
    const tileTex = createPlazaTileTexture();
    const floorMat = new THREE.MeshStandardMaterial({
      map: tileTex,
      roughness: 0.24,
      metalness: 0.14,
      transparent: true,
      opacity: 0.84,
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

    // Monumental 3D Letters: DHANYA [PORTAL] SHRI
    const letterMat = new THREE.MeshStandardMaterial({
      color: 0x0c1829,
      roughness: 0.42,
      metalness: 0.25,
    });
    const letterRefMat = new THREE.MeshBasicMaterial({
      color: 0x16263d,
      transparent: true,
      opacity: 0.36,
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

    const createArchFrame = (zPos, scale = 1, includeReflection = false) => {
      const arch = new THREE.Group();
      arch.position.set(0, 0, zPos);
      arch.scale.setScalar(scale);

      const postGeo = new THREE.BoxGeometry(0.95, 7.2, 1.3);
      const leftPost = new THREE.Mesh(postGeo, archMat);
      leftPost.position.set(-3.8, 3.6, 0);
      const rightPost = new THREE.Mesh(postGeo, archMat);
      rightPost.position.set(3.8, 3.6, 0);

      const lintel = new THREE.Mesh(new THREE.BoxGeometry(8.55, 0.95, 1.3), archMat);
      lintel.position.set(0, 7.45, 0);

      // Subtle warm champagne inner rim lights
      const stripVGeo = new THREE.BoxGeometry(0.12, 6.4, 0.14);
      const stripL = new THREE.Mesh(stripVGeo, champagneGlowMat);
      stripL.position.set(-3.28, 3.5, 0.65);
      const stripR = new THREE.Mesh(stripVGeo, champagneGlowMat);
      stripR.position.set(3.28, 3.5, 0.65);
      const stripTop = new THREE.Mesh(new THREE.BoxGeometry(6.68, 0.12, 0.14), champagneGlowMat);
      stripTop.position.set(0, 6.92, 0.65);

      arch.add(leftPost, rightPost, lintel, stripL, stripR, stripTop);
      scene.add(arch);

      if (includeReflection) {
        const refArch = arch.clone();
        refArch.traverse((child) => {
          if (child.isMesh) {
            child.material = new THREE.MeshBasicMaterial({
              color: child.material === champagneGlowMat ? 0xd9be93 : 0x9aa6b8,
              transparent: true,
              opacity: 0.28,
            });
          }
        });
        reflectionGroup.add(refArch);
      }
    };

    createArchFrame(-10, 1.08, true);

    // Animated Slatted Portal Doors inside Central Archway (z = -10)
    // Closed at scroll = 0; smoothly retract open into the portal jambs as user scrolls
    const buildDoorLeaf = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 3.55, 0, -9.95);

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

      const backing = new THREE.Mesh(new THREE.BoxGeometry(3.45, 7.25, 0.22), backingMat);
      backing.position.set(-side * 1.725, 3.65, -0.08);
      pivot.add(backing);

      const slatGeo = new THREE.BoxGeometry(0.18, 7.25, 0.36);
      for (let i = 0; i < 9; i += 1) {
        const slat = new THREE.Mesh(slatGeo, slatMat);
        const offsetFromPivot = 0.22 + i * 0.38;
        slat.position.set(-side * offsetFromPivot, 3.65, 0.08);
        pivot.add(slat);
      }

      // Subtle champagne edge strip along center meeting seam
      const seamStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 7.1, 0.4),
        champagneGlowMat
      );
      seamStrip.position.set(-side * 3.45, 3.62, 0.09);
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
            opacity: 0.32,
          });
        }
      });
      reflectionGroup.add(refDoor);
    });

    // Repeating Corridor Arches + Dark Vertical Fins (z = -24 to z = -296)
    const finGeo = new THREE.BoxGeometry(0.28, 9.2, 0.95);
    const finMat = new THREE.MeshStandardMaterial({
      color: 0x0d1828,
      roughness: 0.45,
      metalness: 0.2,
    });

    for (let z = -20; z >= -386; z -= 15) {
      createArchFrame(z, 1.28, false);
    }

    for (let z = -18; z >= -386; z -= 2.8) {
      const leftFin = new THREE.Mesh(finGeo, finMat);
      leftFin.position.set(-6.4, 4.6, z);
      const rightFin = new THREE.Mesh(finGeo, finMat);
      rightFin.position.set(6.4, 4.6, z);
      scene.add(leftFin, rightFin);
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

    const bollardGeo = new THREE.BoxGeometry(0.18, 0.72, 0.18);
    for (let z = 24; z >= -366; z -= 8) {
      if (CORRIDOR_LABELS.some((b) => Math.abs(b.z - z) < 3.2)) {
        continue;
      }
      [-3.7, 3.7].forEach((bx) => {
        const post = new THREE.Mesh(bollardGeo, letterMat);
        post.position.set(bx, 0.36, z);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.18, 0.2), champagneGlowMat);
        cap.position.set(bx, 0.78, z);
        scene.add(post, cap);

        if (z > -20) {
          const refPost = new THREE.Mesh(bollardGeo, letterRefMat);
          refPost.position.set(bx, 0.36, z);
          const refCap = new THREE.Mesh(
            new THREE.BoxGeometry(0.2, 0.18, 0.2),
            new THREE.MeshBasicMaterial({ color: 0xd9be93, transparent: true, opacity: 0.35 })
          );
          refCap.position.set(bx, 0.78, z);
          reflectionGroup.add(refPost, refCap);
        }
      });
    }

    // Standing Architectural Name Boards cleanly positioned inside the walkway bay clear of pillars
    const disposableTextures = [tileTex];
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

      const pedBase = new THREE.Mesh(pedBaseGeo, letterMat);
      pedBase.position.y = 0.07;

      const leftLeg = new THREE.Mesh(postGeo, letterMat);
      leftLeg.position.set(-0.82, 0.6, 0);
      const rightLeg = new THREE.Mesh(postGeo, letterMat);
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

    // Sculpted Candle-Wax Statue of Dhanya + White & Sandal Pomeranian running side-by-side on a leash along the left side of the path
    const dog = createPomeranianDog();
    dog.group.scale.setScalar(0.72);
    dog.group.position.set(-1.07, 0, -14.22);
    scene.add(dog.group);

    const statue = createDhanyaCandleStatue();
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

    // Mouse Parallax & Scroll Tracking (Zero React re-renders)
    let targetProgress = 0;
    let currentProgress = 0;
    let mouseX = 0;
    let mouseY = 0;
    let lastScrollTime = 0;
    let lastScrollDir = 1; // 1 = forward (-Z), -1 = backward (+Z)
    let duoYaw = 0;
    let girlX = -1.85;
    let runPhase = 0;
    let dogRunPhase = 0.5;
    let runActivity = 0;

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
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      currentProgress += (targetProgress - currentProgress) * (1 - Math.exp(-dt * 6.5));

      // Camera glides from Plaza (z = 26) smoothly through the Portal and Corridor to z = -334
      const camZ = 26 - currentProgress * 360;
      const camY = 3.0 + Math.sin(currentProgress * Math.PI) * 0.35 - mouseY * 0.35;
      const camX = mouseX * 1.15;

      camera.position.set(camX, camY, camZ);
      camera.lookAt(mouseX * 0.4, 2.55 - mouseY * 0.2, camZ - 26);
      skyDome.position.set(camX, 0, camZ);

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

      // Scroll & cursor-driven bidirectional locomotion on the left side of the path:
      // Runs forward (-Z) on scroll down, turns and runs backward (+Z) on scroll up, stops when scroll stops.
      const duoZ = Math.min(-13.8, camZ - 11.2);
      const scrollDelta = targetProgress - currentProgress;
      const recentlyScrolled = now - lastScrollTime < 150;
      const isScrolling = Math.abs(scrollDelta) > 0.00022 || (recentlyScrolled && Math.abs(scrollDelta) > 0.00004);

      if (Math.abs(scrollDelta) > 0.00015) {
        lastScrollDir = scrollDelta > 0 ? 1 : -1;
      }

      const targetActivity = isScrolling ? 1 : 0;
      const activityRate = isScrolling ? 14 : 11;
      runActivity += (targetActivity - runActivity) * (1 - Math.exp(-dt * activityRate));
      if (runActivity < 0.004 && !isScrolling) {
        runActivity = 0;
      }

      // Cursor lateral steering along the left side of the corridor path (clear of boards at -3.05)
      const targetGirlX = -1.85 + THREE.MathUtils.clamp(mouseX * 0.42, -0.22, 0.45);
      const prevGirlX = girlX;
      girlX += (targetGirlX - girlX) * (1 - Math.exp(-dt * 7.5));
      const lateralBank = THREE.MathUtils.clamp((prevGirlX - girlX) * 2.0, -0.12, 0.12) * runActivity;

      // Smooth shortest-angle turn between facing forward (0) and facing back (PI)
      const targetYaw = lastScrollDir >= 0 ? 0 : Math.PI;
      let yawDiff = targetYaw - duoYaw;
      while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
      while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
      duoYaw += yawDiff * (1 - Math.exp(-dt * 12));

      if (runActivity > 0.001) {
        const speedBoost = THREE.MathUtils.clamp(Math.abs(scrollDelta) * 280, 0.35, 1.9);
        runPhase += dt * (7.2 + speedBoost * 5.6) * runActivity;
        dogRunPhase += dt * (9.2 + speedBoost * 6.8) * runActivity;
      }

      // 1) Statue realistic human running leg & arm gait
      const applyHumanLeg = (leg, phase) => {
        const swing = Math.sin(phase);
        const kneeBend = Math.max(0, -Math.cos(phase) * 0.68 + Math.max(0, swing) * 0.45);
        leg.upper.rotation.x = swing * 0.72 * runActivity;
        leg.lower.rotation.x = -kneeBend * runActivity;
      };

      applyHumanLeg(statue.leftLeg, runPhase);
      applyHumanLeg(statue.rightLeg, runPhase + Math.PI);

      // Left arm swings naturally opposite left leg; right arm holds leash steadily with slight stride swing
      statue.leftArm.shoulder.rotation.x = Math.sin(runPhase + Math.PI) * 0.54 * runActivity;
      statue.leftArm.elbow.rotation.x = 0.55 + Math.max(0, Math.sin(runPhase + Math.PI)) * 0.38 * runActivity;
      statue.rightArm.shoulder.rotation.x = 0.42 + Math.sin(runPhase) * 0.16 * runActivity;
      statue.rightArm.elbow.rotation.x = 0.68 + Math.max(0, Math.sin(runPhase)) * 0.12 * runActivity;

      const statueBounce = Math.abs(Math.sin(runPhase)) * 0.11 * runActivity;
      statue.root.position.set(girlX, 0, duoZ);
      statue.root.rotation.y = duoYaw;
      statue.bodyPivot.position.y = statueBounce;
      statue.bodyPivot.rotation.z = lateralBank;

      statue.torsoGroup.rotation.x = 0.11 * runActivity;
      statue.torsoGroup.rotation.y = Math.cos(runPhase) * 0.05 * runActivity;
      statue.headGroup.rotation.x = -0.07 * runActivity;
      statue.headGroup.rotation.y = THREE.MathUtils.clamp(mouseX * 0.24, -0.3, 0.3) * (1 - runActivity * 0.5);
      statue.hairBackGroup.rotation.x = (0.18 + Math.abs(Math.sin(runPhase)) * 0.14) * runActivity;
      statue.dupattaLeftTail.rotation.x = (0.22 + Math.sin(runPhase) * 0.16) * runActivity;
      statue.dupattaRightTail.rotation.x = (0.22 + Math.cos(runPhase) * 0.16) * runActivity;

      girlShadowDisc.position.set(girlX, 0.025, duoZ);
      girlShadowDisc.scale.setScalar(1 - statueBounce * 1.4);

      // 2) Pomeranian dog runs beside her on the path (to her right side, slightly ahead in facing direction)
      const localDogX = 0.78;
      const localDogZ = -0.44;
      const dogWorldX = girlX + localDogX * Math.cos(duoYaw) + localDogZ * Math.sin(duoYaw);
      const dogWorldZ = duoZ - localDogX * Math.sin(duoYaw) + localDogZ * Math.cos(duoYaw);

      const pFL = dogRunPhase;
      const pFR = dogRunPhase + 0.65;
      const pBL = dogRunPhase + Math.PI + 0.15;
      const pBR = dogRunPhase + Math.PI + 0.8;

      const applyDogLeg = (leg, phase, isFront) => {
        const swing = Math.sin(phase);
        const lift = Math.max(0, Math.cos(phase));
        leg.upper.rotation.x = swing * (isFront ? 0.68 : 0.72) * runActivity;
        leg.lower.rotation.x = (isFront ? -0.85 : 0.75) * lift * runActivity;
      };

      applyDogLeg(dog.flLeg, pFL, true);
      applyDogLeg(dog.frLeg, pFR, true);
      applyDogLeg(dog.blLeg, pBL, false);
      applyDogLeg(dog.brLeg, pBR, false);

      const dogBounce = Math.abs(Math.sin(dogRunPhase)) * 0.1 * runActivity;
      dog.group.position.set(dogWorldX, dogBounce, dogWorldZ);
      dog.group.rotation.y = duoYaw;

      const dogSpinePitch = Math.cos(dogRunPhase) * 0.1 * runActivity;
      dog.bodyGroup.rotation.x = dogSpinePitch;
      dog.bodyGroup.rotation.z = Math.sin(dogRunPhase * 0.5) * 0.04 * runActivity;
      dog.headGroup.rotation.x = -dogSpinePitch * 0.65;
      dog.headGroup.rotation.y = THREE.MathUtils.clamp(mouseX * 0.18, -0.22, 0.22) * (1 - runActivity * 0.5);
      dog.leftEar.rotation.x = -Math.sin(dogRunPhase) * 0.16 * runActivity;
      dog.rightEar.rotation.x = -Math.sin(dogRunPhase + 0.25) * 0.16 * runActivity;
      dog.tailGroup.rotation.z = Math.sin(dogRunPhase * 1.4) * 0.34 * runActivity;
      dog.tailGroup.rotation.x = (-0.16 + Math.cos(dogRunPhase) * 0.12) * runActivity;

      dogShadowDisc.position.set(dogWorldX, 0.025, dogWorldZ);
      dogShadowDisc.scale.setScalar(1 - dogBounce * 1.4);

      // 3) Update curved 3D leash rope segments between her right hand and dog's collar
      statue.root.updateMatrixWorld(true);
      dog.group.updateMatrixWorld(true);
      statue.leashGripAnchor.getWorldPosition(ropeStart);
      dog.collarAnchor.getWorldPosition(ropeEnd);

      ropeMid.addVectors(ropeStart, ropeEnd).multiplyScalar(0.5);
      ropeMid.y -= 0.24 - 0.09 * runActivity;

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

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      disposableTextures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [depthRef, zoneLabelRef]);

  return <div ref={hostRef} className="arch-3d-canvas" aria-hidden="true" />;
}
