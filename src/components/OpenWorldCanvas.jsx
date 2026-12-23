import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function toonMesh(geo, color, outline = true) {
  const mesh = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ color }));
  if (outline) {
    const out = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({ color: 0x11131a, side: THREE.BackSide })
    );
    out.scale.setScalar(1.07);
    mesh.add(out);
  }
  return mesh;
}

function makeFabricTex(baseHex, stripe = false) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 128);
  // Subtle woven grain so characters feel tactile, not flat plastic
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
    ctx.fillRect((i * 29) % 128, (i * 47) % 128, 2, 2);
  }
  ctx.strokeStyle = stripe ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 128; y += stripe ? 8 : 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(128, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function texturedToon(geo, hex, stripe = false, outline = true) {
  const mat = new THREE.MeshToonMaterial({ map: makeFabricTex(hex, stripe) });
  const m = new THREE.Mesh(geo, mat);
  if (outline) {
    const out = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x11131a, side: THREE.BackSide }));
    out.scale.setScalar(1.06);
    m.add(out);
  }
  return m;
}

function makeCharMesh(type) {
  const palette = {
    bos: { shirt: '#1e3a8a', pants: '#172554', shoe: '#11131a', skin: '#f1b47b', hair: '#1e293b', tie: '#d92626' },
    kades: { shirt: '#2e7d32', pants: '#1e293b', shoe: '#3b2f2f', skin: '#e8ad76', hair: '#11131a', peci: true },
    sari: { shirt: '#ea580c', pants: '#7c2d12', shoe: '#3b2f2f', skin: '#eab07e', hair: '#1f2937', caping: true },
    kamu: { shirt: '#6d6864', pants: '#27272a', shoe: '#2c221e', skin: '#f4c7a1', hair: '#5c3d2e', tie: '#8a6d3b' },
    manajer: { shirt: '#64748b', pants: '#334155', shoe: '#11131a', skin: '#e9af78', hair: '#11131a', peci: true }
  }[type] || { shirt: '#64748b', pants: '#334155', shoe: '#11131a', skin: '#f1b47b', hair: '#1e293b' };

  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);

  // Pelvis / hips
  const hips = toonMesh(new THREE.CylinderGeometry(0.24, 0.22, 0.22, 10), palette.pants);
  hips.position.y = 0.86;
  rig.add(hips);

  // Tapered stylized torso
  const torso = toonMesh(new THREE.CylinderGeometry(0.3, 0.23, 0.66, 10), palette.shirt);
  torso.position.y = 1.27;
  rig.add(torso);

  // Shoulders cap for natural silhouette
  const shoulders = toonMesh(new THREE.SphereGeometry(0.27, 10, 8), palette.shirt);
  shoulders.scale.set(1.22, 0.52, 0.72);
  shoulders.position.y = 1.54;
  rig.add(shoulders);

  // Tie or lanyard + yellow folder for Kiano
  if (palette.tie) {
    const collar = toonMesh(new THREE.BoxGeometry(0.28, 0.08, 0.14), '#ffffff', false);
    collar.position.set(0, 1.56, 0.22);
    rig.add(collar);
    const tie = toonMesh(new THREE.ConeGeometry(0.06, 0.42, 4), palette.tie, false);
    tie.rotation.x = Math.PI;
    tie.position.set(0, 1.32, 0.26);
    rig.add(tie);
  }
  if (palette.lanyard) {
    const strap = toonMesh(new THREE.BoxGeometry(0.24, 0.34, 0.03), '#1e293b', false);
    strap.position.set(0, 1.4, 0.25);
    rig.add(strap);
    const badge = toonMesh(new THREE.BoxGeometry(0.16, 0.14, 0.04), '#ffffff', false);
    badge.position.set(0, 1.2, 0.26);
    rig.add(badge);
  }

  // Neck
  const neck = toonMesh(new THREE.CylinderGeometry(0.09, 0.11, 0.18, 8), palette.skin);
  neck.position.y = 1.68;
  rig.add(neck);

  // Rounded stylized head
  const head = toonMesh(new THREE.SphereGeometry(0.28, 12, 10), palette.skin);
  head.scale.set(0.95, 1.05, 0.96);
  head.position.y = 1.98;
  rig.add(head);

  // Ears
  [-0.25, 0.25].forEach((ex) => {
    const ear = toonMesh(new THREE.SphereGeometry(0.055, 6, 6), palette.skin);
    ear.position.set(ex, 1.97, 0);
    rig.add(ear);
  });

  // Eyes & eyebrows (front +Z)
  [-0.09, 0.09].forEach((ex, i) => {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0x11131a })
    );
    eye.position.set(ex, 2.0, 0.24);
    rig.add(eye);
    const brow = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.022, 0.03),
      new THREE.MeshBasicMaterial({ color: 0x11131a })
    );
    brow.position.set(ex, 2.08, 0.25);
    brow.rotation.z = i === 0 ? -0.14 : 0.14;
    rig.add(brow);
  });

  // Sculpted nose & subtle smile line
  const nose = toonMesh(new THREE.ConeGeometry(0.032, 0.075, 5), palette.skin, false);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 1.95, 0.27);
  rig.add(nose);
  const mouth = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.018, 0.02),
    new THREE.MeshBasicMaterial({ color: 0x7c2d12 })
  );
  mouth.position.set(0, 1.88, 0.255);
  rig.add(mouth);

  // Mustache & glasses for Pak Ilham (bos)
  if (type === 'bos') {
    const mustache = new THREE.Mesh(
      new THREE.BoxGeometry(0.19, 0.042, 0.04),
      new THREE.MeshBasicMaterial({ color: 0x1e293b })
    );
    mustache.position.set(0, 1.9, 0.255);
    rig.add(mustache);
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.09, 0.03),
      new THREE.MeshBasicMaterial({ color: 0x11131a, wireframe: true })
    );
    frame.position.set(0, 2.0, 0.265);
    rig.add(frame);
  }

  // Hair / Hat
  if (palette.caping) {
    const cap = toonMesh(new THREE.ConeGeometry(0.56, 0.28, 10), '#eab308');
    cap.position.y = 2.26;
    rig.add(cap);
  } else if (palette.peci) {
    const peci = toonMesh(new THREE.CylinderGeometry(0.24, 0.26, 0.2, 10), '#11131a');
    peci.position.y = 2.22;
    rig.add(peci);
  } else {
    // Full sculpted stylized hair volume (crown + swept bangs + sideburns + back nape)
    const hairCrown = toonMesh(new THREE.SphereGeometry(0.305, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), palette.hair);
    hairCrown.position.set(0, 2.02, -0.02);
    rig.add(hairCrown);
    const hairBack = toonMesh(new THREE.BoxGeometry(0.5, 0.34, 0.24), palette.hair, false);
    hairBack.position.set(0, 1.98, -0.18);
    rig.add(hairBack);
    [-0.24, 0.24].forEach((sx) => {
      const side = toonMesh(new THREE.BoxGeometry(0.11, 0.26, 0.26), palette.hair, false);
      side.position.set(sx, 2.02, -0.02);
      rig.add(side);
    });
    // Swept front bangs matching Kiano's 2D portrait
    const bangL = toonMesh(new THREE.BoxGeometry(0.24, 0.13, 0.12), palette.hair, false);
    bangL.position.set(-0.08, 2.15, 0.22);
    bangL.rotation.z = 0.22;
    rig.add(bangL);
    const bangR = toonMesh(new THREE.BoxGeometry(0.22, 0.11, 0.12), palette.hair, false);
    bangR.position.set(0.1, 2.16, 0.21);
    bangR.rotation.z = -0.18;
    rig.add(bangR);
    const tuft = toonMesh(new THREE.ConeGeometry(0.1, 0.2, 5), palette.hair, false);
    tuft.position.set(-0.02, 2.31, 0.04);
    tuft.rotation.z = -0.35;
    rig.add(tuft);
  }

  // Articulated arms with hands
  const makeArm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.34, 1.5, 0);
    const upper = texturedToon(new THREE.CylinderGeometry(0.085, 0.075, 0.42, 8), palette.shirt, true);
    upper.position.y = -0.2;
    pivot.add(upper);
    const fore = toonMesh(new THREE.CylinderGeometry(0.07, 0.06, 0.36, 8), palette.skin);
    fore.position.y = -0.52;
    pivot.add(fore);
    const hand = toonMesh(new THREE.SphereGeometry(0.072, 8, 6), palette.skin);
    hand.position.y = -0.72;
    pivot.add(hand);
    return pivot;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  rig.add(leftArm, rightArm);

  // Articulated legs with shaped shoes
  const makeLeg = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.13, 0.82, 0);
    const thigh = toonMesh(new THREE.CylinderGeometry(0.105, 0.09, 0.42, 8), palette.pants);
    thigh.position.y = -0.21;
    pivot.add(thigh);
    const shin = toonMesh(new THREE.CylinderGeometry(0.085, 0.072, 0.34, 8), palette.pants);
    shin.position.y = -0.54;
    pivot.add(shin);
    const foot = toonMesh(new THREE.SphereGeometry(0.1, 8, 6), palette.shoe);
    foot.scale.set(0.95, 0.65, 1.45);
    foot.position.set(0, -0.74, 0.06);
    pivot.add(foot);
    return pivot;
  };
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);
  rig.add(leftLeg, rightLeg);

  root.userData = { rig, leftArm, rightArm, leftLeg, rightLeg };
  return root;
}

function makeSign(text, bg = '#fffbe6', fg = '#11131a', w = 2.6, y = 1.4) {
  const group = new THREE.Group();
  // Clean floating nameplate (no wooden stick poking out of character heads)

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = '#11131a';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, c.width - 14, c.height - 14);
  ctx.fillStyle = fg;
  ctx.font = 'bold 54px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, c.height / 2);

  const board = new THREE.Mesh(new THREE.BoxGeometry(w, 0.82, 0.14), [
    new THREE.MeshToonMaterial({ color: '#11131a' }),
    new THREE.MeshToonMaterial({ color: '#11131a' }),
    new THREE.MeshToonMaterial({ color: '#11131a' }),
    new THREE.MeshToonMaterial({ color: '#11131a' }),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c) }),
    new THREE.MeshToonMaterial({ color: '#e5e7eb' })
  ]);
  board.position.y = y + 0.3;
  group.add(board);
  return group;
}

// Scene 4 (Adegan 4): "4. Hari Peresmian" — Koperasi Desa Merah Putih inauguration stage!
function makePeresmianScene() {
  const g = new THREE.Group();

  // Main KOPDES Merah Putih building centered for the big inauguration photo
  const kBase = toonMesh(new THREE.BoxGeometry(9.6, 0.32, 5.0), '#cbd5e1');
  kBase.position.set(0, 0.16, -6.8);
  g.add(kBase);
  const kRed = toonMesh(new THREE.BoxGeometry(9.0, 0.95, 4.0), '#dc2626');
  kRed.position.set(0, 0.78, -6.8);
  g.add(kRed);
  const kWall = toonMesh(new THREE.BoxGeometry(9.0, 1.9, 4.0), '#f8fafc');
  kWall.position.set(0, 2.2, -6.8);
  g.add(kWall);
  const kRoof = toonMesh(new THREE.ConeGeometry(6.3, 2.0, 4), '#c0663d');
  kRoof.rotation.y = Math.PI / 4;
  kRoof.scale.set(1.25, 1, 0.78);
  kRoof.position.set(0, 4.35, -6.8);
  g.add(kRoof);
  const kDoor = toonMesh(new THREE.BoxGeometry(2.2, 1.9, 0.08), '#475569', false);
  kDoor.position.set(0, 1.25, -4.78);
  g.add(kDoor);

  // Festive red inauguration ribbon across the doorway
  const ribbon = toonMesh(new THREE.BoxGeometry(2.8, 0.18, 0.12), '#ef4444', false);
  ribbon.position.set(0, 1.45, -4.5);
  g.add(ribbon);

  // Giant bright banner signboard: PERESMIAN KOPDES MERAH PUTIH
  const bc = document.createElement('canvas');
  bc.width = 768;
  bc.height = 192;
  const bctx = bc.getContext('2d');
  bctx.fillStyle = '#ffffff';
  bctx.fillRect(0, 0, 768, 192);
  bctx.strokeStyle = '#dc2626';
  bctx.lineWidth = 14;
  bctx.strokeRect(7, 7, 754, 178);
  bctx.fillStyle = '#dc2626';
  bctx.font = 'bold 52px sans-serif';
  bctx.textAlign = 'center';
  bctx.fillText('PERESMIAN KOPDES', 384, 76);
  bctx.fillStyle = '#111827';
  bctx.font = 'bold 42px sans-serif';
  bctx.fillText('MERAH PUTIH', 384, 134);
  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 1.35, 0.16),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bc) })
  );
  sign.position.set(0, 2.75, -4.2);
  g.add(sign);

  // Red carpet leading straight toward the inauguration steps
  const carpet = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.05, 8.8),
    new THREE.MeshBasicMaterial({ color: '#dc2626' })
  );
  carpet.position.set(0, 0.04, -0.2);
  g.add(carpet);

  // Festive red-white standing flags (umbul-umbul) flanking the red carpet
  [[-2.2, -3.2], [2.2, -3.2], [-2.2, 1.2], [2.2, 1.2]].forEach(([fx, fz]) => {
    const fPole = toonMesh(new THREE.CylinderGeometry(0.04, 0.05, 3.6, 6), '#e2e8f0', false);
    fPole.position.set(fx, 1.8, fz);
    g.add(fPole);
    const fFlag = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 1.8, 0.04),
      new THREE.MeshBasicMaterial({ color: fx < 0 ? '#dc2626' : '#ffffff' })
    );
    fFlag.position.set(fx + (fx < 0 ? -0.3 : 0.3), 2.5, fz);
    g.add(fFlag);
  });

  // Tall Indonesian flag on the left of the building
  const mPole = toonMesh(new THREE.CylinderGeometry(0.06, 0.08, 5.2, 8), '#e2e8f0', false);
  mPole.position.set(-5.8, 2.6, -5.2);
  g.add(mPole);
  const mRed = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.44, 0.04), new THREE.MeshBasicMaterial({ color: '#dc2626' }));
  mRed.position.set(-5.1, 4.95, -5.2);
  g.add(mRed);
  const mWhite = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.44, 0.04), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  mWhite.position.set(-5.1, 4.5, -5.2);
  g.add(mWhite);

  // Tall orange-fruit shade trees framing the ceremony
  [[-9.5, -4.5], [9.5, -4.5], [-11.5, 4.5], [11.5, 4.5]].forEach(([tx, tz]) => {
    const t = makeTree(false);
    t.position.set(tx, 0, tz);
    g.add(t);
  });

  return g;
}

// Scene 5 (Adegan 5): "5. Serah Terima Jutaan Hektare" — PT Palma Nusa Raya seized palm field!
function makePalmFieldScene() {
  const g = new THREE.Group();

  // Panoramic oil palm plantation backdrop (reusing public/assets/sawit.png with black knockout)
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = '/assets/sawit.png';
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = img.width;
    c.height = img.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const id = ctx.getImageData(0, 0, c.width, c.height);
    const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i] < 22 && d[i + 1] < 22 && d[i + 2] < 22) d[i + 3] = 0;
    }
    ctx.putImageData(id, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.2, side: THREE.DoubleSide });
    [-12, 0, 12].forEach((sx) => {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(15, 8.5), mat);
      plane.position.set(sx, 3.5, -10.5);
      g.add(plane);
    });
  };

  // Barren dry dirt clearing contrasting with the giant claim
  const dirt = toonMesh(new THREE.BoxGeometry(20, 0.08, 12), '#9a7b56', false);
  dirt.position.set(0, 0.03, -2.5);
  g.add(dirt);

  // Giant bold signboard: LAHAN SITAAN / 4,2 JUTA HA
  const sc = document.createElement('canvas');
  sc.width = 768;
  sc.height = 256;
  const sctx = sc.getContext('2d');
  sctx.fillStyle = '#fef08a';
  sctx.fillRect(0, 0, 768, 256);
  sctx.strokeStyle = '#dc2626';
  sctx.lineWidth = 16;
  sctx.strokeRect(8, 8, 752, 240);
  sctx.fillStyle = '#dc2626';
  sctx.font = 'bold 54px sans-serif';
  sctx.textAlign = 'center';
  sctx.fillText('LAHAN SITAAN', 384, 78);
  sctx.fillStyle = '#111827';
  sctx.font = 'bold 64px sans-serif';
  sctx.fillText('4,2 JUTA HA*', 384, 152);
  sctx.font = 'bold 26px sans-serif';
  sctx.fillText('PT PALMA NUSA RAYA  •  *VERIFIKASI MENYUSUL', 384, 210);
  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 2.2, 0.2),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc) })
  );
  sign.position.set(-4.5, 2.1, -5.8);
  g.add(sign);
  [-7.2, -1.8].forEach((px) => {
    const post = toonMesh(new THREE.CylinderGeometry(0.12, 0.14, 2.2, 6), '#475569', false);
    post.position.set(px, 1.1, -5.8);
    g.add(post);
  });

  // Red-white striped seizure barrier posts flanking the foreground entrance
  [[-6.5, 1.8], [6.5, 1.8]].forEach(([bx, bz]) => {
    const bar = toonMesh(new THREE.BoxGeometry(4.2, 0.28, 0.24), '#dc2626');
    bar.position.set(bx, 1.1, bz);
    g.add(bar);
    const legL = toonMesh(new THREE.BoxGeometry(0.2, 1.1, 0.2), '#f8fafc', false);
    legL.position.set(bx - 1.7, 0.55, bz);
    g.add(legL);
    const legR = legL.clone();
    legR.position.x = bx + 1.7;
    g.add(legR);
  });

  return g;
}

// Scene 6 (Adegan 6): "6. Dasar Hukumnya Mana?" — Harvest truck parked inside seized palm field!
function makePalmTruckScene() {
  const g = makePalmFieldScene();
  const harvestTruck = makeTruck();
  harvestTruck.scale.setScalar(1.65);
  harvestTruck.position.set(4.8, 0, -2.2);
  harvestTruck.rotation.y = -0.35;
  g.add(harvestTruck);

  // Warning signboard: DASAR HUKUM: ? / ATURAN MENYUSUL
  const wc = document.createElement('canvas');
  wc.width = 512;
  wc.height = 192;
  const wctx = wc.getContext('2d');
  wctx.fillStyle = '#dc2626';
  wctx.fillRect(0, 0, 512, 192);
  wctx.strokeStyle = '#fef08a';
  wctx.lineWidth = 14;
  wctx.strokeRect(7, 7, 498, 178);
  wctx.fillStyle = '#fef08a';
  wctx.font = 'bold 52px sans-serif';
  wctx.textAlign = 'center';
  wctx.fillText('DASAR HUKUM: ?', 256, 82);
  wctx.fillStyle = '#ffffff';
  wctx.font = 'bold 28px sans-serif';
  wctx.fillText('PANEN JALAN • ATURAN MENYUSUL', 256, 138);
  const wSign = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 1.6, 0.18),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(wc) })
  );
  wSign.position.set(4.8, 3.25, -5.8);
  g.add(wSign);

  return g;
}

// Scene 7 (Adegan 7): "7. Papan di Tengah Kebun" — Three conflicting ownership signboards!
function makePalmFlagsScene() {
  const g = makePalmFieldScene();
  const addBoard = (title, sub, bg, border, fg, x, z, rotY = 0) => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 192;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = border;
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, 498, 178);
    ctx.fillStyle = fg;
    ctx.font = 'bold 48px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, 256, 82);
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(sub, 256, 138);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 1.3, 0.14),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c) })
    );
    board.position.set(x, 2.0, z);
    board.rotation.y = rotY;
    g.add(board);
    const pole = toonMesh(new THREE.CylinderGeometry(0.08, 0.1, 2.0, 6), '#475569', false);
    pole.position.set(x, 1.0, z);
    g.add(pole);
  };
  addBoard('MILIK BUMN', 'PT PALMA NUSA RAYA', '#1e3a8a', '#fef08a', '#ffffff', -3.6, -1.8, 0.18);
  addBoard('SITAAN SATGAS', 'DILARANG MASUK', '#dc2626', '#ffffff', '#fef08a', 0.4, -2.5, 0);
  addBoard('KEBUN KAKEK', 'MILIK BU SARI • 1982', '#166534', '#fde047', '#ffffff', 4.4, -1.6, -0.18);
  return g;
}

// Scene 8 (Adegan 8): "8. Koperasi Masuk Sawit" — Finale cooperative palm oil mill!
function makeFactoryScene() {
  const g = makePalmFieldScene();

  // Industrial-comic cooperative palm oil mill (PABRIK KOPERASI)
  const fBase = toonMesh(new THREE.BoxGeometry(10.4, 0.35, 5.4), '#94a3b8');
  fBase.position.set(0, 0.175, -6.5);
  g.add(fBase);
  const fHall = toonMesh(new THREE.BoxGeometry(9.6, 3.6, 4.4), '#475569');
  fHall.position.set(0, 2.15, -6.5);
  g.add(fHall);
  const fStripe = toonMesh(new THREE.BoxGeometry(9.7, 0.48, 4.5), '#dc2626', false);
  fStripe.position.set(0, 3.45, -6.5);
  g.add(fStripe);
  const fRoof = toonMesh(new THREE.BoxGeometry(10.1, 0.35, 4.9), '#1e293b');
  fRoof.position.set(0, 4.12, -6.5);
  g.add(fRoof);

  // Tall smokestack chimney + fluffy white comic smoke puffs
  const stack = toonMesh(new THREE.CylinderGeometry(0.45, 0.62, 4.8, 10), '#334155');
  stack.position.set(-3.4, 6.2, -7.2);
  g.add(stack);
  [[-3.4, 9.0, 0.65], [-2.9, 9.8, 0.8], [-2.2, 10.6, 0.9]].forEach(([sx, sy, rad]) => {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(rad, 10, 8),
      new THREE.MeshBasicMaterial({ color: '#f8fafc' })
    );
    puff.position.set(sx, sy, -7.2);
    g.add(puff);
  });

  // Roll-up loading bay door
  const bay = toonMesh(new THREE.BoxGeometry(2.8, 2.2, 0.1), '#cbd5e1', false);
  bay.position.set(1.2, 1.45, -4.28);
  g.add(bay);

  // Bold signboard: PABRIK KOPERASI / HILIRISASI SAWIT
  const fc = document.createElement('canvas');
  fc.width = 768;
  fc.height = 192;
  const fctx = fc.getContext('2d');
  fctx.fillStyle = '#ffffff';
  fctx.fillRect(0, 0, 768, 192);
  fctx.strokeStyle = '#dc2626';
  fctx.lineWidth = 14;
  fctx.strokeRect(7, 7, 754, 178);
  fctx.fillStyle = '#dc2626';
  fctx.font = 'bold 58px sans-serif';
  fctx.textAlign = 'center';
  fctx.fillText('PABRIK KOPERASI', 384, 80);
  fctx.fillStyle = '#111827';
  fctx.font = 'bold 34px sans-serif';
  fctx.fillText('18 UNIT  •  HILIRISASI SAWIT*', 384, 142);
  const fSign = new THREE.Mesh(
    new THREE.BoxGeometry(5.8, 1.4, 0.18),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(fc) })
  );
  fSign.position.set(0, 3.3, -4.15);
  g.add(fSign);

  // Parked supply truck beside the factory loading bay
  const truck = makeTruck();
  truck.scale.setScalar(1.85);
  truck.position.set(-5.8, 0, -1.8);
  truck.rotation.y = 0.25;
  g.add(truck);

  return g;
}

function makeMinistryCourtyard() {
  const g = new THREE.Group();

  // Warm stone courtyard ground covering the whole view
  const plaza = toonMesh(new THREE.BoxGeometry(56, 0.4, 56), '#b5a892', false);
  plaza.position.set(0, -0.2, 0);
  g.add(plaza);

  // Darker paved walkway leading straight to the ministry doors
  const walkway = toonMesh(new THREE.BoxGeometry(4.2, 0.08, 18), '#8c816f', false);
  walkway.position.set(0, 0.02, 2.5);
  g.add(walkway);

  // Asphalt road running horizontally in front of the ministry
  const road = toonMesh(new THREE.BoxGeometry(56, 0.08, 4.6), '#3e444f', false);
  road.position.set(0, 0.03, 7.2);
  g.add(road);
  for (let x = -22; x <= 22; x += 3.6) {
    const dash = toonMesh(new THREE.BoxGeometry(1.8, 0.09, 0.22), '#e5e7eb', false);
    dash.position.set(x, 0.035, 7.2);
    g.add(dash);
  }

  // Sidewalk curbs flanking the road
  const curbN = toonMesh(new THREE.BoxGeometry(56, 0.14, 0.45), '#cbbda2', false);
  curbN.position.set(0, 0.07, 4.8);
  g.add(curbN);
  const curbS = toonMesh(new THREE.BoxGeometry(56, 0.14, 0.45), '#cbbda2', false);
  curbS.position.set(0, 0.07, 9.6);
  g.add(curbS);

  // Lawn planter strips left & right of the walkway
  [[-6.8, 2.2, 7.2, 4.2], [6.8, 2.2, 7.2, 4.2]].forEach(([lx, lz, lw, ld]) => {
    const lawn = toonMesh(new THREE.BoxGeometry(lw, 0.1, ld), '#568c49', false);
    lawn.position.set(lx, 0.04, lz);
    g.add(lawn);
  });

  // Two sleek native 3D low-poly ministry cars (SUV + Sedan)
  const makeCleanCar = (cx, cz, bodyCol, isSuv = false) => {
    const car = new THREE.Group();
    const w = 1.62;
    const len = isSuv ? 3.25 : 3.05;
    const lowerH = isSuv ? 0.56 : 0.44;
    const upperH = isSuv ? 0.5 : 0.38;

    // Lower body chassis
    const lower = toonMesh(new THREE.BoxGeometry(w, lowerH, len), bodyCol);
    lower.position.y = 0.28 + lowerH / 2;
    car.add(lower);

    // Upper cabin greenhouse (tinted glass band)
    const upper = toonMesh(
      new THREE.BoxGeometry(w - 0.16, upperH, isSuv ? 2.15 : 1.55),
      '#3b5166'
    );
    upper.position.set(0, 0.28 + lowerH + upperH / 2 - 0.02, isSuv ? -0.18 : -0.12);
    car.add(upper);

    // Body-colored roof cap
    const roof = toonMesh(
      new THREE.BoxGeometry(w - 0.2, 0.1, isSuv ? 2.0 : 1.38),
      bodyCol
    );
    roof.position.set(0, 0.28 + lowerH + upperH + 0.01, isSuv ? -0.2 : -0.14);
    car.add(roof);

    // Front headlights, chrome grille & red government plate
    const grille = toonMesh(new THREE.BoxGeometry(0.76, 0.14, 0.06), '#cbd5e1', false);
    grille.position.set(0, 0.52, len / 2 + 0.01);
    car.add(grille);
    [-0.54, 0.54].forEach((hx) => {
      const lamp = toonMesh(new THREE.BoxGeometry(0.3, 0.15, 0.06), '#fef9c3', false);
      lamp.position.set(hx, 0.56, len / 2 + 0.01);
      car.add(lamp);
      const tail = toonMesh(new THREE.BoxGeometry(0.34, 0.14, 0.06), '#ef4444', false);
      tail.position.set(hx, 0.56, -len / 2 - 0.01);
      car.add(tail);
    });
    const plate = toonMesh(new THREE.BoxGeometry(0.54, 0.16, 0.06), '#dc2626', false);
    plate.position.set(0, 0.34, len / 2 + 0.02);
    car.add(plate);

    // 4 wheels with silver rims
    [[-w / 2 + 0.02, len / 2 - 0.58], [w / 2 - 0.02, len / 2 - 0.58], [-w / 2 + 0.02, -len / 2 + 0.58], [w / 2 - 0.02, -len / 2 + 0.58]].forEach(([wx, wz]) => {
      const wheel = toonMesh(new THREE.CylinderGeometry(0.28, 0.28, 0.22, 12), '#11131a');
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.28, wz);
      car.add(wheel);
      const rim = toonMesh(new THREE.CylinderGeometry(0.14, 0.14, 0.24, 10), '#cbd5e1', false);
      rim.rotation.z = Math.PI / 2;
      rim.position.set(wx, 0.28, wz);
      car.add(rim);
    });

    car.position.set(cx, 0, cz);
    return car;
  };
  g.add(makeCleanCar(5.6, -0.8, '#2b3440', true));
  g.add(makeCleanCar(8.0, -0.8, '#3f4c5e', false));

  // Perimeter fence posts & railings flanking the gate
  [-11.5, -9.2, 9.2, 11.5].forEach((px) => {
    const post = toonMesh(new THREE.BoxGeometry(0.55, 1.6, 0.55), '#d4c8ae');
    post.position.set(px, 0.8, 3.8);
    g.add(post);
  });
  [-10.35, 10.35].forEach((rx) => {
    const wall = toonMesh(new THREE.BoxGeometry(1.9, 0.65, 0.28), '#c5b89c');
    wall.position.set(rx, 0.325, 3.8);
    g.add(wall);
    const rail = toonMesh(new THREE.BoxGeometry(1.9, 0.7, 0.12), '#1f2937', false);
    rail.position.set(rx, 1.05, 3.8);
    g.add(rail);
  });

  // Flanking courtyard trees
  [[-9.5, -2.5], [10.2, -3.5], [-12.0, 2.0], [12.0, 2.0]].forEach(([tx, tz]) => {
    const t = makeTree(false);
    t.position.set(tx, 0, tz);
    g.add(t);
  });

  // Surrounding city shops (ruko) & office skyline so Scene 1 feels urban
  const makeCityBlock = (bx, bz, bw, bh, bd, wallCol, awningCol = null) => {
    const b = new THREE.Group();
    const body = toonMesh(new THREE.BoxGeometry(bw, bh, bd), wallCol);
    body.position.y = bh / 2;
    b.add(body);
    const roof = toonMesh(new THREE.BoxGeometry(bw + 0.3, 0.32, bd + 0.3), '#334155');
    roof.position.y = bh + 0.16;
    b.add(roof);
    if (awningCol) {
      const awning = toonMesh(new THREE.BoxGeometry(bw - 0.3, 0.28, 0.9), awningCol, false);
      awning.position.set(0, 1.85, bd / 2 + 0.35);
      b.add(awning);
      const door = toonMesh(new THREE.BoxGeometry(0.95, 1.5, 0.08), '#1e293b', false);
      door.position.set(0, 0.75, bd / 2 + 0.02);
      b.add(door);
    }
    const floors = Math.max(1, Math.floor((bh - 2.0) / 1.5));
    for (let f = 0; f < floors; f++) {
      [-bw * 0.26, bw * 0.26].forEach((wx) => {
        const win = toonMesh(new THREE.BoxGeometry(0.75, 0.7, 0.08), '#93c5fd', false);
        win.position.set(wx, 2.9 + f * 1.45, bd / 2 + 0.02);
        b.add(win);
      });
    }
    b.position.set(bx, 0, bz);
    return b;
  };
  // Left & right street shops (ruko)
  g.add(makeCityBlock(-15.5, -5.5, 4.2, 5.2, 4.0, '#e2e8f0', '#dc2626'));
  g.add(makeCityBlock(-16.0, -0.5, 3.8, 4.2, 3.6, '#fde68a', '#2563eb'));
  g.add(makeCityBlock(15.5, -5.5, 4.2, 5.4, 4.0, '#f1f5f9', '#16a34a'));
  g.add(makeCityBlock(16.0, -0.5, 3.8, 4.0, 3.6, '#fed7aa', '#ea580c'));
  // Rear city skyline towers
  g.add(makeCityBlock(-12.5, -14.8, 4.8, 9.5, 4.4, '#94a3b8'));
  g.add(makeCityBlock(-6.2, -15.6, 5.2, 11.2, 4.6, '#64748b'));
  g.add(makeCityBlock(6.4, -15.4, 5.0, 10.4, 4.6, '#7c8fa6'));
  g.add(makeCityBlock(13.0, -14.8, 4.6, 8.8, 4.2, '#94a3b8'));

  return g;
}

function makeBalaiDesa() {
  const g = new THREE.Group();
  const wood = '#9c6638';
  const woodDark = '#6b4226';
  const roofCol = '#b85334';
  const stone = '#9ca3af';

  // Raised wooden platform & front steps
  const deck = toonMesh(new THREE.BoxGeometry(10.6, 0.45, 5.8), '#b07d4f');
  deck.position.set(0, 0.225, 0);
  g.add(deck);
  const step1 = toonMesh(new THREE.BoxGeometry(4.2, 0.22, 0.8), '#b07d4f');
  step1.position.set(0, 0.11, 3.2);
  g.add(step1);

  // 8 timber Joglo pillars with stone plinths
  [-4.4, -1.8, 1.8, 4.4].forEach((px) => {
    [-2.2, 2.2].forEach((pz) => {
      const plinth = toonMesh(new THREE.BoxGeometry(0.42, 0.28, 0.42), stone, false);
      plinth.position.set(px, 0.56, pz);
      g.add(plinth);
      const pillar = toonMesh(new THREE.BoxGeometry(0.28, 2.75, 0.28), wood);
      pillar.position.set(px, 2.0, pz);
      g.add(pillar);
    });
  });

  // Side wooden railings
  [-4.4, 4.4].forEach((rx) => {
    const rail = toonMesh(new THREE.BoxGeometry(0.14, 0.72, 4.4), woodDark, false);
    rail.position.set(rx, 0.9, 0);
    g.add(rail);
  });

  // Tiered terracotta Joglo roof
  const lowerRoof = toonMesh(new THREE.ConeGeometry(7.9, 1.65, 4), roofCol);
  lowerRoof.rotation.y = Math.PI / 4;
  lowerRoof.scale.set(1.12, 1, 0.72);
  lowerRoof.position.set(0, 4.05, 0);
  g.add(lowerRoof);

  const upperRoof = toonMesh(new THREE.ConeGeometry(4.6, 2.1, 4), '#a34427');
  upperRoof.rotation.y = Math.PI / 4;
  upperRoof.scale.set(1.05, 1, 0.78);
  upperRoof.position.set(0, 5.25, 0);
  g.add(upperRoof);

  // Hanging "BALAI DESA" wooden sign
  const sc = document.createElement('canvas');
  sc.width = 512;
  sc.height = 140;
  const sctx = sc.getContext('2d');
  sctx.fillStyle = '#e5c185';
  sctx.fillRect(0, 0, sc.width, sc.height);
  sctx.strokeStyle = '#3b2414';
  sctx.lineWidth = 12;
  sctx.strokeRect(6, 6, sc.width - 12, sc.height - 12);
  sctx.fillStyle = '#2b180a';
  sctx.font = 'bold 58px sans-serif';
  sctx.textAlign = 'center';
  sctx.textBaseline = 'middle';
  sctx.fillText('BALAI DESA', sc.width / 2, sc.height / 2);
  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.75, 0.14), [
    new THREE.MeshToonMaterial({ color: woodDark }),
    new THREE.MeshToonMaterial({ color: woodDark }),
    new THREE.MeshToonMaterial({ color: woodDark }),
    new THREE.MeshToonMaterial({ color: woodDark }),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc) }),
    new THREE.MeshToonMaterial({ color: woodDark })
  ]);
  signBoard.position.set(0, 2.85, 2.42);
  g.add(signBoard);

  // Inside meeting table & chairs
  const table = toonMesh(new THREE.BoxGeometry(2.8, 0.14, 1.3), '#b07d4f');
  table.position.set(0, 1.15, 0);
  g.add(table);
  [[-1.2, -0.5], [1.2, -0.5], [-1.2, 0.5], [1.2, 0.5]].forEach(([lx, lz]) => {
    const leg = toonMesh(new THREE.BoxGeometry(0.12, 0.7, 0.12), woodDark, false);
    leg.position.set(lx, 0.8, lz);
    g.add(leg);
  });
  [-0.9, 0, 0.9].forEach((cx) => {
    const chair = toonMesh(new THREE.BoxGeometry(0.45, 0.52, 0.45), wood, false);
    chair.position.set(cx, 0.72, -1.05);
    g.add(chair);
  });

  // Left notice board (Papan Pengumuman) with small tiled roof & pinned papers
  const board = new THREE.Group();
  [-0.85, 0.85].forEach((px) => {
    const p = toonMesh(new THREE.BoxGeometry(0.16, 2.1, 0.16), wood);
    p.position.set(px, 1.05, 0);
    board.add(p);
  });
  const panel = toonMesh(new THREE.BoxGeometry(1.9, 1.25, 0.1), '#c5925d');
  panel.position.set(0, 1.35, 0);
  board.add(panel);
  [[-0.45, 1.5], [0.1, 1.35], [0.55, 1.55]].forEach(([px, py]) => {
    const paper = toonMesh(new THREE.BoxGeometry(0.38, 0.48, 0.04), '#fef9c3', false);
    paper.position.set(px, py, 0.07);
    board.add(paper);
  });
  const bRoof = toonMesh(new THREE.BoxGeometry(2.3, 0.18, 0.9), roofCol);
  bRoof.position.set(0, 2.15, 0);
  board.add(bRoof);
  board.position.set(-7.2, 0, 0.8);
  g.add(board);

  // Right wooden podium & extra chairs
  const podium = toonMesh(new THREE.BoxGeometry(0.75, 1.15, 0.58), wood);
  podium.position.set(6.4, 0.575, 1.0);
  g.add(podium);
  [7.6, 8.4, 9.2].forEach((cx) => {
    const cSeat = toonMesh(new THREE.BoxGeometry(0.48, 0.46, 0.46), wood);
    cSeat.position.set(cx, 0.23, 1.2);
    g.add(cSeat);
  });

  // Native 3D Indonesian village houses (rumah warga) — warm plaster, terracotta roof, front teras
  const makeHouse = (hx, hz, variant = 1) => {
    const h = new THREE.Group();
    const wallCol = variant === 1 ? '#f3ead8' : '#e8dcc4';
    const trimCol = '#6b4733';
    const tileCol = variant === 1 ? '#c0663d' : '#b25432';

    const base = toonMesh(new THREE.BoxGeometry(4.6, 0.25, 3.6), '#9ca3af');
    base.position.y = 0.125;
    h.add(base);

    const body = toonMesh(new THREE.BoxGeometry(4.2, 2.15, 3.1), wallCol);
    body.position.y = 1.32;
    h.add(body);

    const roof = toonMesh(new THREE.ConeGeometry(3.45, 1.55, 4), tileCol);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.18, 1, 0.94);
    roof.position.y = 3.12;
    h.add(roof);

    // Front teras overhang & timber posts
    const terasRoof = toonMesh(new THREE.BoxGeometry(4.1, 0.18, 1.1), tileCol);
    terasRoof.position.set(0, 2.02, 2.0);
    h.add(terasRoof);
    [-1.75, 1.75].forEach((px) => {
      const post = toonMesh(new THREE.BoxGeometry(0.14, 1.82, 0.14), trimCol, false);
      post.position.set(px, 1.12, 2.42);
      h.add(post);
    });

    // Wooden door & two shuttered windows
    const door = toonMesh(new THREE.BoxGeometry(0.78, 1.4, 0.08), trimCol, false);
    door.position.set(0, 0.95, 1.58);
    h.add(door);
    [-1.25, 1.25].forEach((wx) => {
      const frame = toonMesh(new THREE.BoxGeometry(0.78, 0.78, 0.08), trimCol, false);
      frame.position.set(wx, 1.32, 1.58);
      h.add(frame);
      const glass = toonMesh(new THREE.BoxGeometry(0.58, 0.58, 0.09), '#93c5fd', false);
      glass.position.set(wx, 1.32, 1.6);
      h.add(glass);
    });

    h.position.set(hx, 0, hz);
    return h;
  };
  g.add(makeHouse(-13.2, -3.2, 1));
  g.add(makeHouse(13.2, -3.2, 2));

  // Farm plot (lahan pertanian) with plowed soil rows & sprouts on the left
  const plot = new THREE.Group();
  const soil = toonMesh(new THREE.BoxGeometry(4.8, 0.1, 3.6), '#7c5333', false);
  soil.position.y = 0.04;
  plot.add(soil);
  for (let rx = -1.8; rx <= 1.8; rx += 0.9) {
    const row = toonMesh(new THREE.BoxGeometry(0.55, 0.12, 3.2), '#5c3a21', false);
    row.position.set(rx, 0.08, 0);
    plot.add(row);
    for (let rz = -1.1; rz <= 1.1; rz += 0.72) {
      const sprout = toonMesh(new THREE.ConeGeometry(0.16, 0.34, 5), '#4d9a3e', false);
      sprout.position.set(rx, 0.28, rz);
      plot.add(sprout);
    }
  }
  plot.position.set(-11.2, 0, 10.6);
  g.add(plot);

  // Wooden animal pen (kandang hewan) with low-poly goats on the right
  const pen = new THREE.Group();
  const penFloor = toonMesh(new THREE.BoxGeometry(4.4, 0.08, 3.2), '#b89f6d', false);
  penFloor.position.y = 0.03;
  pen.add(penFloor);
  [[-2.1, -1.5], [2.1, -1.5], [-2.1, 1.5], [2.1, 1.5]].forEach(([px, pz]) => {
    const post = toonMesh(new THREE.BoxGeometry(0.16, 1.0, 0.16), woodDark);
    post.position.set(px, 0.5, pz);
    pen.add(post);
  });
  [0.4, 0.75].forEach((ry) => {
    const rN = toonMesh(new THREE.BoxGeometry(4.2, 0.09, 0.09), wood, false);
    rN.position.set(0, ry, -1.5);
    pen.add(rN);
    const rS = toonMesh(new THREE.BoxGeometry(4.2, 0.09, 0.09), wood, false);
    rS.position.set(0, ry, 1.5);
    pen.add(rS);
    const rW = toonMesh(new THREE.BoxGeometry(0.09, 0.09, 3.0), wood, false);
    rW.position.set(-2.1, ry, 0);
    pen.add(rW);
    const rE = toonMesh(new THREE.BoxGeometry(0.09, 0.09, 3.0), wood, false);
    rE.position.set(2.1, ry, 0);
    pen.add(rE);
  });
  // Load the two spotted cow illustrations with border-flood-fill transparency
  const loadCow = (url, ax, az, rotY) => {
    const cImg = new Image();
    cImg.crossOrigin = 'anonymous';
    cImg.src = url;
    cImg.onload = () => {
      const c = document.createElement('canvas');
      c.width = cImg.width;
      c.height = cImg.height;
      const ctx = c.getContext('2d');
      ctx.drawImage(cImg, 0, 0);
      const id = ctx.getImageData(0, 0, c.width, c.height);
      const d = id.data;
      const w = c.width;
      const h = c.height;
      const seen = new Uint8Array(w * h);
      const q = [0, w - 1, (h - 1) * w, h * w - 1];
      while (q.length) {
        const idx = q.pop();
        if (seen[idx]) continue;
        const p = idx * 4;
        if (d[p] > 235 && d[p + 1] > 235 && d[p + 2] > 235) {
          seen[idx] = 1;
          d[p + 3] = 0;
          const x = idx % w;
          const y = (idx / w) | 0;
          if (x > 0) q.push(idx - 1);
          if (x < w - 1) q.push(idx + 1);
          if (y > 0) q.push(idx - w);
          if (y < h - 1) q.push(idx + w);
        }
      }
      ctx.putImageData(id, 0, 0);
      const tex = new THREE.CanvasTexture(c);
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.25, side: THREE.DoubleSide });
      const aspect = w / h;
      const cowPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.7 * aspect, 1.7), mat);
      cowPlane.position.set(ax, 0.85, az);
      cowPlane.rotation.y = rotY;
      cowPlane.userData = { baseX: ax, baseY: 0.85, phase: ax < 0 ? 0 : 1.7, isGraze: url.includes('graze') };
      pen.add(cowPlane);
      if (!g.userData.cows) g.userData.cows = [];
      g.userData.cows.push(cowPlane);
    };
  };
  loadCow('/assets/cow_stand.png', -0.9, 0.25, 0.25);
  loadCow('/assets/cow_graze.png', 0.95, -0.25, -0.2);
  pen.position.set(12.2, 0, 10.6);
  g.add(pen);

  // Foreground left village house (rumah warga) filling empty lawn
  const fgHouse = makeHouse(-9.8, 13.8, 2);
  fgHouse.rotation.y = 0.28;
  g.add(fgHouse);

  // Foreground right mini soccer field (lapangan bola desa)
  const field = new THREE.Group();
  const turf = toonMesh(new THREE.BoxGeometry(7.2, 0.06, 4.8), '#3f8f42', false);
  turf.position.y = 0.03;
  field.add(turf);
  const lineMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
  const borderN = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.02, 0.1), lineMat);
  borderN.position.set(0, 0.07, -2.1);
  field.add(borderN);
  const borderS = borderN.clone();
  borderS.position.z = 2.1;
  field.add(borderS);
  const borderW = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 4.2), lineMat);
  borderW.position.set(-3.4, 0.07, 0);
  field.add(borderW);
  const borderE = borderW.clone();
  borderE.position.x = 3.4;
  field.add(borderE);
  const midLine = borderW.clone();
  midLine.position.x = 0;
  field.add(midLine);
  const circle = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.72, 24), lineMat);
  circle.rotation.x = -Math.PI / 2;
  circle.position.set(0, 0.075, 0);
  field.add(circle);
  [-3.45, 3.45].forEach((gx) => {
    const crossbar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.4), lineMat);
    crossbar.position.set(gx, 0.9, 0);
    field.add(crossbar);
    [-0.7, 0.7].forEach((gz) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.08), lineMat);
      post.position.set(gx, 0.45, gz);
      field.add(post);
    });
  });
  field.position.set(11.6, 0, 17.5);
  field.scale.set(2.15, 1, 2.0);
  g.add(field);

  // Bangunan KOPERASI DESA MERAH PUTIH (modeled after user reference)
  const kopdes = new THREE.Group();
  const kBase = toonMesh(new THREE.BoxGeometry(8.6, 0.32, 4.6), '#cbd5e1');
  kBase.position.y = 0.16;
  kopdes.add(kBase);
  // Lower red dado wall + upper cream wall
  const kBodyRed = toonMesh(new THREE.BoxGeometry(8.0, 0.9, 3.6), '#dc2626');
  kBodyRed.position.y = 0.77;
  kopdes.add(kBodyRed);
  const kBody = toonMesh(new THREE.BoxGeometry(8.0, 1.8, 3.6), '#f8fafc');
  kBody.position.y = 2.12;
  kopdes.add(kBody);
  // Terracotta hip roof + center gable
  const kRoof = toonMesh(new THREE.ConeGeometry(5.6, 1.9, 4), '#c0663d');
  kRoof.rotation.y = Math.PI / 4;
  kRoof.scale.set(1.26, 1, 0.78);
  kRoof.position.y = 4.25;
  kopdes.add(kRoof);
  const kVeranda = toonMesh(new THREE.BoxGeometry(8.6, 0.2, 1.5), '#c0663d');
  kVeranda.position.set(0, 2.75, 2.1);
  kopdes.add(kVeranda);
  // 4 veranda pillars with red bases
  [-3.8, -1.35, 1.35, 3.8].forEach((px) => {
    const pBase = toonMesh(new THREE.BoxGeometry(0.28, 0.8, 0.28), '#dc2626', false);
    pBase.position.set(px, 0.72, 2.65);
    kopdes.add(pBase);
    const pTop = toonMesh(new THREE.BoxGeometry(0.22, 1.6, 0.22), '#f8fafc', false);
    pTop.position.set(px, 1.92, 2.65);
    kopdes.add(pTop);
  });
  // Left window (Simpan Pinjam), center opening (Gerai Sembako), right door (Gudang Pupuk & Gas)
  const kWinL = toonMesh(new THREE.BoxGeometry(1.5, 1.0, 0.08), '#93c5fd', false);
  kWinL.position.set(-2.6, 1.55, 1.82);
  kopdes.add(kWinL);
  const kShop = toonMesh(new THREE.BoxGeometry(2.1, 1.7, 0.08), '#475569', false);
  kShop.position.set(0, 1.2, 1.82);
  kopdes.add(kShop);
  const kGudang = toonMesh(new THREE.BoxGeometry(1.8, 1.6, 0.08), '#64748b', false);
  kGudang.position.set(2.6, 1.15, 1.82);
  kopdes.add(kGudang);
  // Wide crisp signboard: KOPERASI DESA MERAH PUTIH
  const kCanvas = document.createElement('canvas');
  kCanvas.width = 768;
  kCanvas.height = 192;
  const kCtx = kCanvas.getContext('2d');
  kCtx.fillStyle = '#ffffff';
  kCtx.fillRect(0, 0, 768, 192);
  kCtx.strokeStyle = '#dc2626';
  kCtx.lineWidth = 14;
  kCtx.strokeRect(7, 7, 754, 178);
  kCtx.fillStyle = '#111827';
  kCtx.font = 'bold 54px sans-serif';
  kCtx.textAlign = 'center';
  kCtx.fillText('KOPERASI DESA', 384, 72);
  kCtx.fillStyle = '#dc2626';
  kCtx.font = 'bold 58px sans-serif';
  kCtx.fillText('MERAH PUTIH', 384, 134);
  kCtx.fillStyle = '#1f2937';
  kCtx.font = 'bold 20px sans-serif';
  kCtx.fillText('SIMPAN PINJAM  •  GERAI SEMBAKO  •  PUPUK & GAS', 384, 168);
  const kSign = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 1.15, 0.16),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(kCanvas) })
  );
  kSign.position.set(0, 2.55, 3.55);
  kopdes.add(kSign);
  // Flagpole with Merah Putih (Indonesian flag) on the left
  const pole = toonMesh(new THREE.CylinderGeometry(0.05, 0.07, 4.4, 8), '#e2e8f0', false);
  pole.position.set(-4.65, 2.2, 2.2);
  kopdes.add(pole);
  const flagRed = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.36, 0.04), new THREE.MeshBasicMaterial({ color: '#dc2626' }));
  flagRed.position.set(-4.1, 4.18, 2.2);
  kopdes.add(flagRed);
  const flagWhite = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.36, 0.04), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  flagWhite.position.set(-4.1, 3.82, 2.2);
  kopdes.add(flagWhite);

  kopdes.position.set(21.2, 0, -2.5);
  kopdes.rotation.y = -0.35;
  g.add(kopdes);

  // Extra village shade trees flanking the Balai Desa & foreground road
  [[-9.5, -5.5], [9.5, -5.5], [-16.5, 2.0], [16.5, 2.0], [-5.2, 8.8], [5.2, 9.4], [-8.8, 12.2], [8.6, 12.6]].forEach(([tx, tz]) => {
    const t = makeTree(false);
    t.position.set(tx, 0, tz);
    g.add(t);
  });

  // Lush grass tufts & tiny wildflowers lining the village path
  const tuftMat = new THREE.MeshToonMaterial({ color: '#4d8b3a' });
  const flowerCols = ['#fde047', '#f472b6', '#ffffff', '#fb923c'];
  for (let i = 0; i < 28; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const gx = side * (2.6 + ((i * 3.7) % 12));
    const gz = -4 + ((i * 2.9) % 21);
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.36, 5), tuftMat);
    tuft.position.set(gx, 0.16, gz);
    g.add(tuft);
    if (i % 3 === 0) {
      const fl = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 6, 6),
        new THREE.MeshBasicMaterial({ color: flowerCols[i % flowerCols.length] })
      );
      fl.position.set(gx + 0.18, 0.22, gz + 0.12);
      g.add(fl);
    }
  }

  // Lahan sawit (oil palm plantation) backdrop strip behind Balai Desa
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = '/assets/sawit.png';
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = img.width;
    c.height = img.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const id = ctx.getImageData(0, 0, c.width, c.height);
    const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i] < 22 && d[i + 1] < 22 && d[i + 2] < 22) d[i + 3] = 0;
    }
    ctx.putImageData(id, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.2, side: THREE.DoubleSide });
    [-10.5, 10.5].forEach((sx) => {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), mat);
      plane.position.set(sx, 3.6, -12.8);
      g.add(plane);
    });
  };

  // Warm sun & fluffy low-poly clouds floating above the village
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 16, 12),
    new THREE.MeshBasicMaterial({ color: '#fde047' })
  );
  sun.position.set(12.5, 10.5, -12.0);
  g.add(sun);

  const makeCloud = (cx, cy, cz, s = 1) => {
    const cl = new THREE.Group();
    [[-0.9, 0, 0.72], [0, 0.28, 0.92], [0.95, 0, 0.68]].forEach(([ox, oy, rad]) => {
      const puff = new THREE.Mesh(
        new THREE.SphereGeometry(rad, 10, 8),
        new THREE.MeshBasicMaterial({ color: '#f8fafc' })
      );
      puff.position.set(ox, oy, 0);
      cl.add(puff);
    });
    cl.position.set(cx, cy, cz);
    cl.scale.setScalar(s);
    return cl;
  };
  g.add(makeCloud(-9.5, 9.2, -10.5, 1.25));
  g.add(makeCloud(1.5, 10.2, -11.5, 1.1));
  g.add(makeCloud(8.0, 8.6, -9.8, 0.95));

  return g;
}

function makeMinistryBuilding() {
  const g = new THREE.Group();
  const cream = '#cfd8e3';
  const trim = '#334155';
  const baseCol = '#1e293b';
  const glass = '#2b7fb8';

  // Main stepped wings (left & right)
  const mainWing = toonMesh(new THREE.BoxGeometry(13.6, 5.2, 4.4), cream);
  mainWing.position.set(0, 2.6, 0);
  g.add(mainWing);

  // Foundation plinth
  const plinth = toonMesh(new THREE.BoxGeometry(14.0, 0.45, 4.8), baseCol);
  plinth.position.set(0, 0.225, 0);
  g.add(plinth);

  // Mid cornice & roof overhang
  const midTrim = toonMesh(new THREE.BoxGeometry(14.1, 0.28, 4.9), trim);
  midTrim.position.set(0, 3.65, 0);
  g.add(midTrim);
  const topRoof = toonMesh(new THREE.BoxGeometry(14.6, 0.34, 5.2), trim);
  topRoof.position.set(0, 5.3, 0);
  g.add(topRoof);

  // Center raised tower
  const tower = toonMesh(new THREE.BoxGeometry(4.8, 6.4, 4.9), cream);
  tower.position.set(0, 3.2, 0.15);
  g.add(tower);
  const towerRoof = toonMesh(new THREE.BoxGeometry(5.5, 0.36, 5.4), trim);
  towerRoof.position.set(0, 6.5, 0.15);
  g.add(towerRoof);
  const crown = toonMesh(new THREE.BoxGeometry(3.8, 0.38, 4.2), baseCol);
  crown.position.set(0, 6.85, 0.15);
  g.add(crown);

  // Vertical pilasters & blue-grey windows on both wings
  [-5.6, -4.0, -2.8, 2.8, 4.0, 5.6].forEach((px) => {
    const pil = toonMesh(new THREE.BoxGeometry(0.28, 4.8, 0.2), trim, false);
    pil.position.set(px, 2.6, 2.26);
    g.add(pil);
  });
  [-5.0, -3.5, 3.5, 5.0].forEach((wx) => {
    [1.25, 2.85, 4.45].forEach((wy) => {
      const win = toonMesh(new THREE.BoxGeometry(1.05, 0.92, 0.1), glass, false);
      win.position.set(wx, wy, 2.22);
      g.add(win);
    });
  });

  // Tall center glass curtain wall
  [-1.2, -0.4, 0.4, 1.2].forEach((cx) => {
    const cw = toonMesh(new THREE.BoxGeometry(0.62, 2.0, 0.1), glass, false);
    cw.position.set(cx, 4.5, 2.62);
    g.add(cw);
  });

  // Portico canopy + sign
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = '#11131a';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, c.width - 10, c.height - 10);
  ctx.fillStyle = '#11131a';
  ctx.font = 'bold 42px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('KEMENTERIAN PERCEPATAN', c.width / 2, 68);
  ctx.fillText('SEGALA SESUATU', c.width / 2, 128);

  const canopy = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.05, 2.2), [
    new THREE.MeshToonMaterial({ color: trim }),
    new THREE.MeshToonMaterial({ color: trim }),
    new THREE.MeshToonMaterial({ color: trim }),
    new THREE.MeshToonMaterial({ color: baseCol }),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c) }),
    new THREE.MeshToonMaterial({ color: trim })
  ]);
  canopy.position.set(0, 2.45, 3.25);
  g.add(canopy);

  // Two portico pillars
  [-1.75, 1.75].forEach((px) => {
    const pillar = toonMesh(new THREE.BoxGeometry(0.45, 2.0, 0.45), cream);
    pillar.position.set(px, 1.0, 4.0);
    g.add(pillar);
  });

  // Glass double entrance doors + steps
  const door = toonMesh(new THREE.BoxGeometry(2.1, 1.75, 0.14), glass, false);
  door.position.set(0, 0.9, 2.64);
  g.add(door);
  const step = toonMesh(new THREE.BoxGeometry(3.4, 0.24, 1.3), baseCol);
  step.position.set(0, 0.12, 3.2);
  g.add(step);

  // Flagpole + Indonesian red-and-white flag on left
  const poleBase = toonMesh(new THREE.BoxGeometry(1.1, 0.26, 1.1), baseCol);
  poleBase.position.set(-8.1, 0.13, 3.2);
  g.add(poleBase);
  const pole = toonMesh(new THREE.CylinderGeometry(0.08, 0.1, 7.6, 8), '#e2e8f0');
  pole.position.set(-8.1, 3.9, 3.2);
  g.add(pole);
  const flagRed = toonMesh(new THREE.BoxGeometry(1.7, 0.56, 0.06), '#dc2626', false);
  flagRed.position.set(-7.22, 7.35, 3.2);
  g.add(flagRed);
  const flagWhite = toonMesh(new THREE.BoxGeometry(1.7, 0.56, 0.06), '#ffffff', false);
  flagWhite.position.set(-7.22, 6.79, 3.2);
  g.add(flagWhite);

  return g;
}

function makeCoop(rotY = 0) {
  const g = new THREE.Group();
  const wall = toonMesh(new THREE.BoxGeometry(2.6, 1.5, 1.8), '#f8fafc');
  wall.position.y = 0.75;
  g.add(wall);
  const stripe = toonMesh(new THREE.BoxGeometry(2.66, 0.42, 1.86), '#d92626', false);
  stripe.position.y = 1.25;
  g.add(stripe);
  const roof = toonMesh(new THREE.ConeGeometry(2.15, 0.9, 4), '#b91c1c');
  roof.position.y = 1.95;
  roof.rotation.y = Math.PI / 4;
  g.add(roof);
  const door = toonMesh(new THREE.BoxGeometry(0.62, 0.9, 0.08), '#475569', false);
  door.position.set(0, 0.45, 0.92);
  g.add(door);
  g.rotation.y = rotY;
  return g;
}

let cachedTreeMat = null;
let treeMatCallbacks = [];
function getTreeMat(cb) {
  if (cachedTreeMat) return cb(cachedTreeMat);
  treeMatCallbacks.push(cb);
  if (treeMatCallbacks.length > 1) return;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = '/assets/tree.png';
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = img.width;
    c.height = img.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const id = ctx.getImageData(0, 0, c.width, c.height);
    const d = id.data;
    const w = c.width;
    const h = c.height;
    const seen = new Uint8Array(w * h);
    const q = [0, w - 1, (h - 1) * w, h * w - 1];
    while (q.length) {
      const idx = q.pop();
      if (seen[idx]) continue;
      const p = idx * 4;
      if (d[p] > 235 && d[p + 1] > 235 && d[p + 2] > 235) {
        seen[idx] = 1;
        d[p + 3] = 0;
        const x = idx % w;
        const y = (idx / w) | 0;
        if (x > 0) q.push(idx - 1);
        if (x < w - 1) q.push(idx + 1);
        if (y > 0) q.push(idx - w);
        if (y < h - 1) q.push(idx + w);
      }
    }
    ctx.putImageData(id, 0, 0);
    cachedTreeMat = {
      mat: new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, alphaTest: 0.25, side: THREE.DoubleSide }),
      aspect: w / h
    };
    treeMatCallbacks.forEach((fn) => fn(cachedTreeMat));
    treeMatCallbacks = [];
  };
}

function makeTree(palm = false) {
  const g = new THREE.Group();
  if (palm) {
    const trunk = toonMesh(new THREE.CylinderGeometry(0.12, 0.18, 2.4, 5), '#6d4c41');
    trunk.position.y = 1.2;
    g.add(trunk);
    for (let i = 0; i < 4; i++) {
      const leaf = toonMesh(new THREE.BoxGeometry(1.3, 0.14, 0.32), '#2e7d32');
      leaf.position.set(Math.cos((i * Math.PI) / 2) * 0.55, 2.35, Math.sin((i * Math.PI) / 2) * 0.55);
      leaf.rotation.y = (-i * Math.PI) / 2;
      leaf.rotation.z = -0.35;
      g.add(leaf);
    }
  } else {
    getTreeMat(({ mat, aspect }) => {
      const h = 7.2;
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(h * aspect, h), mat);
      plane.position.y = h / 2 - 0.18;
      g.add(plane);
    });
  }
  return g;
}

function makeTruck() {
  const g = new THREE.Group();
  const cab = toonMesh(new THREE.BoxGeometry(0.9, 0.85, 1.0), '#d92626');
  cab.position.set(0.85, 0.65, 0);
  g.add(cab);
  const bed = toonMesh(new THREE.BoxGeometry(1.65, 0.62, 1.05), '#f8fafc');
  bed.position.set(-0.4, 0.58, 0);
  g.add(bed);
  const cargo = toonMesh(new THREE.BoxGeometry(1.4, 0.45, 0.85), '#4e342e');
  cargo.position.set(-0.4, 0.96, 0);
  g.add(cargo);
  [-0.85, 0.05, 0.85].forEach((wx) => {
    const w = toonMesh(new THREE.CylinderGeometry(0.24, 0.24, 1.16, 8), '#11131a', false);
    w.rotation.x = Math.PI / 2;
    w.position.set(wx, 0.24, 0);
    g.add(w);
  });
  return g;
}

export default function OpenWorldCanvas({
  sceneIdx,
  npcType,
  npcLabel,
  consequenceKey,
  inputRef,
  onApproach,
  dialogOpen
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const worldRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [webglErr, setWebglErr] = useState('');
  const [retryKey, setRetryKey] = useState(0);
  const [loadPct, setLoadPct] = useState(null);

  useEffect(() => {
    setLoadPct(0);
    let pct = 0;
    const iv = setInterval(() => {
      pct = Math.min(100, pct + 2);
      setLoadPct(pct);
      if (pct >= 100) {
        clearInterval(iv);
        setTimeout(() => setLoadPct(null), 550);
      }
    }, 52);
    return () => clearInterval(iv);
  }, [sceneIdx]);

  const approachRef = useRef(onApproach);
  approachRef.current = onApproach;
  const dialogOpenRef = useRef(dialogOpen);
  dialogOpenRef.current = dialogOpen;

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.02;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    } catch {
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'default' });
        renderer.setPixelRatio(1);
        renderer.shadowMap.enabled = false;
      } catch (e2) {
        setWebglErr(String(e2?.message || e2 || 'Unknown WebGL error'));
        setWebglFailed(true);
        return;
      }
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#8ecae0');
    scene.fog = new THREE.Fog('#9fd3e6', 26, 52);

    const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 100);
    scene.add(new THREE.HemisphereLight('#cbeeff', '#5a7848', 0.55));
    scene.add(new THREE.AmbientLight(0xffffff, 0.42));
    const dir = new THREE.DirectionalLight(0xfff1d0, 0.82);
    dir.position.set(10, 16, 10);
    dir.castShadow = true;
    dir.shadow.mapSize.set(2048, 2048);
    scene.add(dir);

    // Big open-world ground & crossroads (hidden during Scene 1 illustrated courtyard)
    const defaultGroundGroup = new THREE.Group();
    scene.add(defaultGroundGroup);

    const gTex = (() => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#6f9e5a';
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 420; i++) {
        ctx.fillStyle = i % 3 === 0 ? '#5c8a47' : i % 3 === 1 ? '#7fae68' : '#659450';
        const gx = (i * 73) % 256;
        const gy = (i * 137) % 256;
        ctx.fillRect(gx, gy, 3, 6);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(14, 14);
      return tex;
    })();
    const ground = new THREE.Mesh(
      new THREE.BoxGeometry(56, 0.5, 56),
      new THREE.MeshToonMaterial({ map: gTex })
    );
    ground.position.y = -0.25;
    defaultGroundGroup.add(ground);

    // Crossroads (warm soft dirt-stone path, easier on the eyes)
    const roadH = toonMesh(new THREE.BoxGeometry(54, 0.06, 3.6), '#b5a58d', false);
    roadH.position.y = 0.01;
    defaultGroundGroup.add(roadH);
    const roadV = toonMesh(new THREE.BoxGeometry(3.6, 0.06, 54), '#b5a58d', false);
    roadV.position.y = 0.01;
    defaultGroundGroup.add(roadV);

    // Surrounding static village props (hidden during Scene 1 city ministry)
    const villageGroup = new THREE.Group();
    scene.add(villageGroup);

    const coopVillage = makeCoop(0);
    coopVillage.position.set(-7, 0, -6);
    villageGroup.add(coopVillage);

    const bank = toonMesh(new THREE.BoxGeometry(4.2, 2.2, 2.2), '#f8fafc');
    bank.position.set(8, 1.1, -6);
    villageGroup.add(bank);
    const bankSign = makeSign('BANK', '#2563eb', '#ffffff', 2.2, 2.4);
    bankSign.position.set(8, 0, -4.8);
    villageGroup.add(bankSign);

    [[-13, -10], [-14, 4], [-10, 10], [11, -12], [14, 6], [12, 12], [-4, -14], [5, -14]].forEach(
      ([x, z], i) => {
        const t = makeTree(i >= 4);
        t.position.set(x, 0, z);
        villageGroup.add(t);
      }
    );

    // Player avatar (Kiano) starts on the sidewalk across the street facing the ministry
    const player = makeCharMesh('kamu');
    player.position.set(0, 0, 10.6);
    player.rotation.y = Math.PI;
    scene.add(player);

    // Glowing objective ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.05, 1.45, 28),
      new THREE.MeshBasicMaterial({ color: 0xffd23f, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.06, -1.5);
    scene.add(ring);

    const npcGroup = new THREE.Group();
    scene.add(npcGroup);

    const backdropGroup = new THREE.Group();
    scene.add(backdropGroup);

    const propGroup = new THREE.Group();
    scene.add(propGroup);

    const trucks = [];
    const worldTruck = makeTruck();
    worldTruck.scale.set(1.55, 1.55, 1.55);
    worldTruck.position.set(-6, 0, 7.2);
    scene.add(worldTruck);
    trucks.push({ obj: worldTruck, speed: 2.2 });

    const keys = new Set();
    const onKeyDown = (e) => {
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        keys.add(k);
        e.preventDefault();
      }
    };
    const onKeyUp = (e) => keys.delete(e.key.toLowerCase());
    const clearKeys = () => {
      keys.clear();
      if (inputRef.current) {
        inputRef.current.x = 0;
        inputRef.current.z = 0;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearKeys);
    document.addEventListener('visibilitychange', clearKeys);

    const resize = () => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    let notifiedNear = false;
    let rafId = 0;
    let lastTime = 0;
    const targetPos = new THREE.Vector3(0, 0, -1.5);

    const animate = (t = 0) => {
      rafId = requestAnimationFrame(animate);
      const sec = t * 0.001;
      const dt = Math.min(0.05, Math.max(0, sec - lastTime));
      lastTime = sec;

      let mx = 0;
      let mz = 0;
      if (!dialogOpenRef.current) {
        const dpad = inputRef.current || { x: 0, z: 0 };
        if (keys.has('w') || keys.has('arrowup')) mz -= 1;
        if (keys.has('s') || keys.has('arrowdown')) mz += 1;
        if (keys.has('a') || keys.has('arrowleft')) mx -= 1;
        if (keys.has('d') || keys.has('arrowright')) mx += 1;
        mx += dpad.x;
        mz += dpad.z;
      }

      const len = Math.hypot(mx, mz);
      if (len > 0.05) {
        mx /= len;
        mz /= len;
        const speed = 6.2;
        const nextX = Math.max(-20, Math.min(20, player.position.x + mx * speed * dt));
        const nextZ = Math.max(-18, Math.min(18, player.position.z + mz * speed * dt));
        const blocked = (px, pz) => {
          if (!worldRef.current) return false;
          const idx = worldRef.current.sceneIdx;
          const boxes =
            idx === 0 || idx === 2
              ? [
                  [-7.4, 7.4, -10.5, -4.6],   // Ministry building
                  [4.1, 9.6, -3.4, 1.8],      // Two parked ministry cars (generous solid margin)
                  [-12.0, -8.8, 3.2, 4.4],    // Left perimeter fence
                  [8.8, 12.0, 3.2, 4.4],      // Right perimeter fence
                  [-20.0, -13.0, -14.0, 6.0], // Left flanking ruko & buildings
                  [13.0, 20.0, -14.0, 6.0]    // Right flanking ruko & buildings
                ]
              : idx === 1
                ? [
                    [-5.4, 5.4, -9.2, -3.2],   // Balai Desa Joglo
                    [-8.3, -6.1, -6.2, -4.6],  // Papan pengumuman
                    [5.8, 9.6, -5.8, -4.2],    // Podium & kursi desa
                    [-15.3, -11.1, -11.1, -7.7], // Rumah warga kiri
                    [11.1, 15.3, -11.1, -7.7],   // Rumah warga kanan
                    [-13.8, -8.6, 2.5, 6.3],     // Lahan pertanian / sawah (jauh dari jalan)
                    [9.9, 14.5, 2.7, 6.1],        // Kandang hewan (area rumput kanan, jauh dari jalan)
                    [18.2, 24.2, -10.8, -6.4]     // Bangunan KOPDES
                  ]
                : idx === 3
                  ? [
                      [-5.1, 5.1, -9.4, -4.3],  // KOPDES Merah Putih main building
                      [-6.3, -5.3, -5.7, -4.7], // Indonesian flagpole
                      [-2.6, -1.8, -3.6, -2.8], // Umbul-umbul front left
                      [1.8, 2.6, -3.6, -2.8],   // Umbul-umbul front right
                      [-2.6, -1.8, 0.8, 1.6],   // Umbul-umbul rear left
                      [1.8, 2.6, 0.8, 1.6]      // Umbul-umbul rear right
                    ]
                : idx === 4 || idx === 5 || idx === 6 || idx === 7
                  ? [
                      [-8.2, -0.8, -6.4, -5.2], // Giant "LAHAN SITAAN 4,2 JUTA HA" signboard
                      [-8.9, -4.1, 1.3, 2.3],   // Left red-white barrier
                      [4.1, 8.9, 1.3, 2.3],     // Right red-white barrier
                      ...(idx === 5
                        ? [
                            [2.1, 7.6, -4.2, -0.2], // Parked harvest truck (solid margin)
                            [2.4, 7.2, -5.8, -4.6]  // "DASAR HUKUM: ?" warning sign
                          ]
                        : []),
                      ...(idx === 6
                        ? [
                            [-5.5, -1.7, -2.5, -1.1], // "MILIK BUMN" signboard
                            [-1.5, 2.3, -3.2, -1.8],  // "SITAAN SATGAS" signboard
                            [2.5, 6.3, -2.3, -0.9]    // "KEBUN KAKEK" signboard
                          ]
                        : []),
                      ...(idx === 7
                        ? [
                            [-5.4, 5.4, -9.4, -3.9], // PABRIK KOPERASI building
                            [-8.4, -3.2, -3.8, 0.2]  // Parked supply truck
                          ]
                        : [])
                    ]
                : [
                    // Default village scenes (Adegan 4–8): Coop, Bank, and all trees
                    [-9.8, -4.2, -8.4, -3.6],
                    [5.6, 10.4, -7.6, -4.4],
                    [-13.9, -12.1, -10.9, -9.1],
                    [-14.9, -13.1, 3.1, 4.9],
                    [-10.9, -9.1, 9.1, 10.9],
                    [10.1, 11.9, -12.9, -11.1],
                    [13.1, 14.9, 5.1, 6.9],
                    [11.1, 12.9, 11.1, 12.9],
                    [-4.9, -3.1, -14.9, -13.1],
                    [4.1, 5.9, -14.9, -13.1]
                  ];
          return boxes.some(([x0, x1, z0, z1]) => px > x0 && px < x1 && pz > z0 && pz < z1);
        };
        if (!blocked(nextX, player.position.z)) player.position.x = nextX;
        if (!blocked(player.position.x, nextZ)) player.position.z = nextZ;
        player.rotation.y = Math.atan2(mx, mz);
        if (!reducedMotion) {
          const swing = Math.sin(sec * 10);
          const u = player.userData;
          if (u && u.leftArm) {
            u.leftArm.rotation.x = swing * 0.6;
            u.rightArm.rotation.x = -swing * 0.6;
            u.leftLeg.rotation.x = -swing * 0.65;
            u.rightLeg.rotation.x = swing * 0.65;
            u.rig.position.y = Math.abs(Math.cos(sec * 10)) * 0.08;
          }
        }
      } else {
        player.position.y = 0;
        if (!reducedMotion) {
          const u = player.userData;
          if (u && u.leftArm) {
            u.leftArm.rotation.x *= 0.85;
            u.rightArm.rotation.x *= 0.85;
            u.leftLeg.rotation.x *= 0.85;
            u.rightLeg.rotation.x *= 0.85;
            u.rig.position.y = Math.sin(sec * 2.4) * 0.025;
          }
        }
      }

      // Smooth follow camera
      const camTargetX = player.position.x;
      const camTargetZ = player.position.z + 9.2;
      camera.position.x += (camTargetX - camera.position.x) * 0.09;
      camera.position.z += (camTargetZ - camera.position.z) * 0.09;
      camera.position.y = 6.2;
      camera.lookAt(player.position.x, 1.1, player.position.z - 1.5);

      // Ring pulse & calm grounded NPC activity (gesturing / briefing, never bouncing)
      if (!reducedMotion) {
        ring.scale.setScalar(1 + Math.sin(sec * 4) * 0.08);
        npcGroup.position.y = 0;
        const npcMesh = npcGroup.children[0];
        if (npcMesh && npcMesh.userData) {
          const u = npcMesh.userData;
          if (u.rightArm) u.rightArm.rotation.x = -0.55 + Math.sin(sec * 2.2) * 0.18;
          if (u.leftArm) u.leftArm.rotation.x = -0.15 + Math.sin(sec * 1.4 + 1.0) * 0.08;
        }
      }

      // Moving truck on south road — visible ONLY in city scene (Adegan 1)
      const isCity = worldRef.current?.sceneIdx === 0;
      trucks.forEach((tr) => {
        tr.obj.visible = isCity;
        if (isCity && !reducedMotion) {
          tr.obj.position.x += tr.speed * dt;
          if (tr.obj.position.x > 22) tr.obj.position.x = -22;
        }
      });

      // Distance trigger to NPC
      const dist = Math.hypot(player.position.x - targetPos.x, player.position.z - targetPos.z);
      if (dist < 2.8 && !notifiedNear) {
        notifiedNear = true;
        approachRef.current(true);
      } else if (dist > 3.6 && notifiedNear) {
        notifiedNear = false;
        approachRef.current(false);
      }

      renderer.render(scene, camera);
    };
    animate();

    // Falling leaves particle group (visible in village/plantation scenes)
    const leavesGroup = new THREE.Group();
    const leafColors = ['#4d9a3e', '#65a30d', '#f59e0b', '#84cc16'];
    const leafGeo = new THREE.BoxGeometry(0.2, 0.03, 0.12);
    const leaves = [];
    for (let i = 0; i < 28; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: leafColors[i % leafColors.length] });
      const leaf = new THREE.Mesh(leafGeo, mat);
      leaf.position.set(
        (Math.random() - 0.5) * 28,
        1.5 + Math.random() * 10,
        (Math.random() - 0.5) * 18
      );
      leaf.userData = {
        speed: 0.5 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        drift: 0.4 + Math.random() * 0.6
      };
      leavesGroup.add(leaf);
      leaves.push(leaf);
    }
    scene.add(leavesGroup);

    worldRef.current = {
      player,
      npcGroup,
      backdropGroup,
      villageGroup,
      defaultGroundGroup,
      propGroup,
      leavesGroup,
      ring,
      targetPos,
      trucksRef: trucks,
      resetNear: () => { notifiedNear = false; }
    };

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearKeys);
      document.removeEventListener('visibilitychange', clearKeys);
      window.removeEventListener('resize', resize);
      renderer.dispose();
      worldRef.current = null;
    };
  }, [retryKey]);

  // Reposition NPC & objective ring when scene changes
  useEffect(() => {
    const w = worldRef.current;
    if (!w) return;
    while (w.npcGroup.children.length) w.npcGroup.remove(w.npcGroup.children[0]);
    while (w.backdropGroup.children.length) w.backdropGroup.remove(w.backdropGroup.children[0]);
    while (w.propGroup.children.length) w.propGroup.remove(w.propGroup.children[0]);

    const npc = makeCharMesh(npcType);
    w.npcGroup.add(npc);
    const labelSign = makeSign(npcLabel, '#ffd23f', '#11131a', 2.4, 2.35);
    labelSign.position.set(0, 0.35, 0);
    w.npcGroup.add(labelSign);

    // Hide default green grass & village houses on Scene 1 (replaced by full 3D ministry courtyard)
    // Smooth fade-in transition on every scene switch
    if (canvasRef.current) {
      const el = canvasRef.current;
      el.style.transition = 'none';
      el.style.opacity = '0';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.style.transition = 'opacity 0.95s cubic-bezier(0.22, 1, 0.36, 1)';
          el.style.opacity = '1';
        });
      });
    }

    w.sceneIdx = sceneIdx;
    const isCity = sceneIdx === 0 || sceneIdx === 2;
    w.villageGroup.visible = !isCity && sceneIdx !== 1 && sceneIdx !== 3 && sceneIdx !== 4 && sceneIdx !== 5 && sceneIdx !== 6 && sceneIdx !== 7;
    w.defaultGroundGroup.visible = !isCity;

    w.resetNear();
    approachRef.current(false);
    // Scene 1 & Scene 3: Ministry urban courtyard | Scene 2: Balai Desa Joglo + village props
    if (isCity) {
      const courtyard = makeMinistryCourtyard();
      w.backdropGroup.add(courtyard);
      const ministry = makeMinistryBuilding();
      ministry.position.set(0, 0, -7.8);
      w.backdropGroup.add(ministry);
      w.npcGroup.visible = sceneIdx === 2; // Scene 1: Pak Ilham inside; Scene 3: Pak Ilham greets beside car
      const tx = sceneIdx === 0 ? 0 : 3.1;
      const tz = sceneIdx === 0 ? -3.5 : -0.6;
      w.targetPos.set(tx, 0, tz);
      w.ring.position.set(tx, 0.06, tz);
    } else if (sceneIdx === 1) {
      const balai = makeBalaiDesa();
      balai.position.set(0, 0, -6.2);
      w.backdropGroup.add(balai);
      w.npcGroup.visible = true;
      w.targetPos.set(0, 0, -1.5);
      w.ring.position.set(0, 0.06, -1.5);
    } else if (sceneIdx === 3) {
      const peresmian = makePeresmianScene();
      w.backdropGroup.add(peresmian);
      w.npcGroup.visible = true;
      w.targetPos.set(-4.2, 0, 2.8);
      w.ring.position.set(-4.2, 0.06, 2.8);
    } else if (sceneIdx === 4) {
      const palm = makePalmFieldScene();
      w.backdropGroup.add(palm);
      w.npcGroup.visible = true;
      w.targetPos.set(5.5, 0, 4.5);
      w.ring.position.set(5.5, 0.06, 4.5);
    } else if (sceneIdx === 5) {
      const palmTruck = makePalmTruckScene();
      w.backdropGroup.add(palmTruck);
      w.npcGroup.visible = true;
      w.targetPos.set(0, 0, 6.2);
      w.ring.position.set(0, 0.06, 6.2);
    } else if (sceneIdx === 6) {
      const palmFlags = makePalmFlagsScene();
      w.backdropGroup.add(palmFlags);
      w.npcGroup.visible = true;
      w.targetPos.set(-6.5, 0, 6.5);
      w.ring.position.set(-6.5, 0.06, 6.5);
    } else if (sceneIdx === 7) {
      const factory = makeFactoryScene();
      w.backdropGroup.add(factory);
      w.npcGroup.visible = true;
      w.targetPos.set(6.5, 0, 1.2);
      w.ring.position.set(6.5, 0.06, 1.2);
    } else {
      w.npcGroup.visible = true;
      w.targetPos.set(0, 0, -1.5);
      w.ring.position.set(0, 0.06, -1.5);
    }

    const spots = [
      [0, -1.5],
      [-5.5, -2.5],
      [3.1, -0.6],
      [-4.2, 2.8],
      [5.5, 4.5],
      [0, 6.2],
      [-6.5, 6.5],
      [6.5, 1.2]
    ];
    const [tx, tz] = spots[sceneIdx % spots.length];
    w.npcGroup.position.set(tx, 0, tz);
    w.ring.position.set(tx, 0.06, tz);
    w.targetPos.set(tx, 0, tz);
    w.resetNear();
  }, [sceneIdx, npcType, npcLabel]);

  // Spawn consequence prop when player chooses A/B/C
  useEffect(() => {
    const w = worldRef.current;
    if (!w) return;
    while (w.propGroup.children.length) w.propGroup.remove(w.propGroup.children[0]);
    if (!consequenceKey) return;

    const px = w.targetPos.x;
    const pz = w.targetPos.z - 2.4;

    if (consequenceKey === 'coop_forest' || consequenceKey === 'coop_village') {
      const c = makeCoop(0);
      c.position.set(px, 0, pz);
      w.propGroup.add(c);
    } else if (consequenceKey === 'coop_graveyard') {
      const c = makeCoop(0.2);
      c.position.set(px, 0, pz);
      w.propGroup.add(c);
      [-1.8, 1.8].forEach((ox) => {
        const n = toonMesh(new THREE.BoxGeometry(0.35, 0.8, 0.16), '#cbd5e1');
        n.position.set(px + ox, 0.4, pz + 0.6);
        w.propGroup.add(n);
      });
    } else if (consequenceKey === 'banner_backwards') {
      const c = makeCoop(Math.PI);
      c.position.set(px, 0, pz);
      w.propGroup.add(c);
      const s = makeSign('PERESMIAN!', '#d92626', '#ffffff', 3.0, 2.2);
      s.position.set(px, 0, pz + 1.4);
      w.propGroup.add(s);
    } else if (consequenceKey === 'four_signs') {
      ['BUMN', 'SATGAS', 'MITRA', 'LUAS: ???'].forEach((t, i) => {
        const s = makeSign(t, i % 2 ? '#ffd23f' : '#ffffff', '#11131a', 1.7, 1.3);
        s.position.set(px - 2.4 + i * 1.6, 0, pz);
        w.propGroup.add(s);
      });
    } else if (consequenceKey === 'kopdes_truck' || consequenceKey === 'kso_truck') {
      const tr = makeTruck();
      tr.position.set(px, 0, pz);
      w.propGroup.add(tr);
      const s = makeSign(consequenceKey === 'kopdes_truck' ? 'KOPDES' : 'KSO', '#ffd23f', '#11131a', 2.0, 1.8);
      s.position.set(px, 0, pz + 1.1);
      w.propGroup.add(s);
    } else {
      const s = makeSign('STATUS BARU!', '#ffd23f', '#11131a', 2.6, 1.5);
      s.position.set(px, 0, pz);
      w.propGroup.add(s);
    }
  }, [consequenceKey]);

  return (
    <div ref={containerRef} style={{ position: 'absolute', inset: 0 }}>
      {!webglFailed ? (
        <canvas key={retryKey} ref={canvasRef} className="gl-canvas" />
      ) : (
        <div className="webgl-fallback">
          <div>Mode teks aktif (WebGL tidak tersedia di perangkat ini).</div>
          <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
            Klik tombol &quot;Mulai Dialog&quot; di kanan atas untuk lanjut.
          </div>
          {webglErr && (
            <div style={{ fontSize: '0.72rem', opacity: 0.75, marginTop: '6px', maxWidth: '420px' }}>
              Detail: {webglErr}
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              setWebglErr('');
              setWebglFailed(false);
              setRetryKey((k) => k + 1);
            }}
            style={{
              marginTop: '12px',
              padding: '8px 16px',
              fontFamily: 'Bangers, sans-serif',
              fontSize: '1rem',
              letterSpacing: '0.05em',
              background: '#facc15',
              color: '#11131a',
              border: '2px solid #11131a',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            🔄 COBA MUAT ULANG 3D
          </button>
        </div>
      )}

      {/* Smooth comic loading bar overlay (0% -> 100%) on every scene change */}
      {loadPct !== null && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 40,
            backgroundColor: '#0f172a',
            backgroundImage: 'radial-gradient(#1e293b 2px, transparent 2px)',
            backgroundSize: '18px 18px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            pointerEvents: loadPct >= 100 ? 'none' : 'auto',
            opacity: loadPct >= 100 ? 0 : 1,
            transition: 'opacity 0.28s ease'
          }}
        >
          <div
            style={{
              fontFamily: 'Bangers, sans-serif',
              fontSize: '1.9rem',
              letterSpacing: '0.06em',
              color: '#facc15',
              marginBottom: '12px'
            }}
          >
            MEMUAT ADEGAN {sceneIdx + 1}...
          </div>
          <div
            style={{
              width: 'min(360px, 85%)',
              height: '22px',
              background: '#1e293b',
              border: '3px solid #facc15',
              borderRadius: '999px',
              overflow: 'hidden',
              boxShadow: '4px 4px 0 #11131a'
            }}
          >
            <div
              style={{
                width: `${loadPct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #facc15, #f59e0b)',
                transition: 'width 0.1s linear'
              }}
            />
          </div>
          <div
            style={{
              marginTop: '10px',
              fontWeight: 900,
              fontSize: '1rem',
              color: '#f8fafc',
              letterSpacing: '0.06em'
            }}
          >
            {loadPct}%
          </div>
        </div>
      )}
    </div>
  );
}
