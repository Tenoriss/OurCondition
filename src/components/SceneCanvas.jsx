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

export default function SceneCanvas({ sceneKey }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#8ad0e6');
    const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
    camera.position.set(0, 4.4, 9.6);
    camera.lookAt(0, 1.3, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.72));
    const dir = new THREE.DirectionalLight(0xfff4d6, 0.85);
    dir.position.set(6, 10, 6);
    scene.add(dir);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const actors = { bobs: [], trucks: [], smokes: [] };

    const resize = () => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 360;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastTime = 0;
    const animate = (t = 0) => {
      rafId = requestAnimationFrame(animate);
      const sec = t * 0.001;
      const dt = Math.min(0.05, Math.max(0, sec - lastTime));
      lastTime = sec;

      if (!reducedMotion) {
        camera.position.x = Math.sin(sec * 0.45) * 0.35;
        camera.lookAt(0, 1.25, 0);
        actors.bobs.forEach((b) => {
          b.obj.position.y = Math.abs(Math.sin(sec * 3.1 + b.phase)) * 0.1;
        });
        actors.trucks.forEach((tr) => {
          tr.obj.position.x += tr.speed * dt;
          if (tr.obj.position.x > 7) tr.obj.position.x = -7;
        });
        actors.smokes.forEach((sm) => {
          const cycle = (sec * 0.8 + sm.offset) % 2.1;
          sm.obj.position.y = 3.0 + cycle * 1.15;
          sm.obj.scale.setScalar(0.7 + cycle * 0.35);
        });
      }
      renderer.render(scene, camera);
    };
    animate();

    engineRef.current = { scene, worldGroup, actors };

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      renderer.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    const { scene, worldGroup, actors } = engine;

    while (worldGroup.children.length) worldGroup.remove(worldGroup.children[0]);
    actors.bobs = [];
    actors.trucks = [];
    actors.smokes = [];
    scene.background = new THREE.Color('#8ad0e6');

    const addGround = (color = '#87c46a') => {
      const g = toonMesh(new THREE.BoxGeometry(26, 0.5, 16), color, false);
      g.position.set(0, -0.25, 0);
      worldGroup.add(g);
    };

    const addSign = (text, x, y, z, bg = '#fffbe6', fg = '#11131a', w = 2.6) => {
      const group = new THREE.Group();
      const post = toonMesh(new THREE.BoxGeometry(0.14, y, 0.14), '#5c4033');
      post.position.y = y / 2;
      group.add(post);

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
      group.position.set(x, 0, z);
      worldGroup.add(group);
    };

    const addChar = (type, x, z, phase = 0) => {
      const palette = {
        bos: { body: '#1e3a8a', hat: '#1e293b', tie: '#d92626' },
        kades: { body: '#2e7d32', hat: '#11131a' },
        sari: { body: '#ea580c', hat: '#eab308', caping: true },
        kamu: { body: '#6d6864', hat: '#5c3d2e' },
        manajer: { body: '#64748b', hat: '#11131a' }
      }[type] || { body: '#64748b', hat: '#11131a' };

      const g = new THREE.Group();
      const body = toonMesh(new THREE.BoxGeometry(0.68, 0.95, 0.42), palette.body);
      body.position.y = 0.85;
      g.add(body);
      const legs = toonMesh(new THREE.BoxGeometry(0.56, 0.45, 0.32), '#1e293b');
      legs.position.y = 0.22;
      g.add(legs);
      const head = toonMesh(new THREE.BoxGeometry(0.54, 0.54, 0.5), '#f1b47b');
      head.position.y = 1.62;
      g.add(head);
      if (palette.caping) {
        const cap = toonMesh(new THREE.ConeGeometry(0.62, 0.34, 6), palette.hat);
        cap.position.y = 1.98;
        g.add(cap);
      } else {
        const hair = toonMesh(new THREE.BoxGeometry(0.58, 0.18, 0.54), palette.hat);
        hair.position.y = 1.92;
        g.add(hair);
      }
      if (palette.tie) {
        const tie = toonMesh(new THREE.BoxGeometry(0.12, 0.52, 0.46), palette.tie, false);
        tie.position.y = 0.96;
        g.add(tie);
      }
      g.position.set(x, 0, z);
      worldGroup.add(g);
      actors.bobs.push({ obj: g, phase });
    };

    const addCoop = (x, z, rotY = 0) => {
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
      g.position.set(x, 0, z);
      g.rotation.y = rotY;
      worldGroup.add(g);
    };

    const addTree = (x, z, palm = false) => {
      const g = new THREE.Group();
      const trunk = toonMesh(new THREE.CylinderGeometry(0.12, 0.18, palm ? 2.4 : 1.4, 5), '#6d4c41');
      trunk.position.y = palm ? 1.2 : 0.7;
      g.add(trunk);
      if (palm) {
        for (let i = 0; i < 4; i++) {
          const leaf = toonMesh(new THREE.BoxGeometry(1.3, 0.14, 0.32), '#2e7d32');
          leaf.position.set(Math.cos((i * Math.PI) / 2) * 0.55, 2.35, Math.sin((i * Math.PI) / 2) * 0.55);
          leaf.rotation.y = (-i * Math.PI) / 2;
          leaf.rotation.z = -0.35;
          g.add(leaf);
        }
      } else {
        const crown = toonMesh(new THREE.ConeGeometry(0.85, 1.6, 6), '#2f855a');
        crown.position.y = 1.9;
        g.add(crown);
      }
      g.position.set(x, 0, z);
      worldGroup.add(g);
    };

    const addTruck = (x, z, label = '') => {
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
      g.position.set(x, 0, z);
      worldGroup.add(g);
      if (label) addSign(label, x, 1.2, z + 0.9, '#ffd23f', '#11131a', 1.8);
      actors.trucks.push({ obj: g, speed: 1.5 });
    };

    const addFactory = (x, z) => {
      const g = new THREE.Group();
      const hall = toonMesh(new THREE.BoxGeometry(2.2, 1.4, 1.6), '#94a3b8');
      hall.position.y = 0.7;
      g.add(hall);
      const stack = toonMesh(new THREE.CylinderGeometry(0.2, 0.26, 2.2, 6), '#475569');
      stack.position.set(0.65, 1.8, -0.3);
      g.add(stack);
      g.position.set(x, 0, z);
      worldGroup.add(g);
      for (let i = 0; i < 3; i++) {
        const puff = toonMesh(new THREE.DodecahedronGeometry(0.32, 0), '#e2e8f0', false);
        puff.position.set(x + 0.65, 3.0 + i * 0.7, z - 0.3);
        worldGroup.add(puff);
        actors.smokes.push({ obj: puff, offset: i * 0.7 });
      }
    };

    switch (sceneKey) {
      case 'office':
        addGround('#d9c6a3');
        {
          const desk = toonMesh(new THREE.BoxGeometry(5.5, 0.9, 1.6), '#8b5e34');
          desk.position.set(0, 0.45, 0.5);
          worldGroup.add(desk);
        }
        addChar('bos', -1.4, -0.2, 0);
        addChar('kamu', 1.4, -0.2, 1.5);
        addSign('TARGET 80.000', 0, 2.1, -1.6, '#ffd23f', '#11131a', 3.4);
        break;
      case 'coop_village':
        addGround('#8ac971');
        addCoop(0, -0.4, 0);
        addChar('sari', -2.1, 0.9, 0.2);
        addChar('kades', -1.1, 1.3, 1.1);
        addChar('kamu', 2.0, 0.9, 2.0);
        addTree(-4.2, -1.4);
        addTree(4.2, -1.6);
        break;
      case 'coop_forest':
        scene.background = new THREE.Color('#6db4c9');
        addGround('#4d7c43');
        addCoop(0, -0.5, 0);
        [[-3, -1], [-3.8, 1], [-2.2, -2.5], [2.8, -1.2], [3.6, 0.8], [2.2, -2.6]].forEach(([x, z]) => addTree(x, z));
        addChar('bos', -1.6, 1.5, 0);
        addChar('kamu', 1.6, 1.5, 1.4);
        break;
      case 'coop_graveyard':
        scene.background = new THREE.Color('#94a3b8');
        addGround('#7f8c72');
        addCoop(0, -0.6, 0.2);
        [[-2.5, 0.2], [-1.8, 1.1], [2.1, 0.3], [2.9, 1.0], [-3.2, -1.2]].forEach(([x, z]) => {
          const n = toonMesh(new THREE.BoxGeometry(0.32, 0.72, 0.14), '#cbd5e1');
          n.position.set(x, 0.36, z);
          worldGroup.add(n);
        });
        addChar('bos', -0.9, 1.8, 0);
        addChar('kamu', 1.2, 1.8, 1.5);
        break;
      case 'village_hall':
      case 'meeting_circle':
        addGround('#9bd17f');
        addCoop(0, -2.2, 0);
        addChar('kades', 0, 0.2, 0);
        addChar('sari', -1.8, 0.8, 0.8);
        addChar('kamu', 1.8, 0.8, 1.6);
        addChar('manajer', -0.9, 1.6, 2.2);
        break;
      case 'sign_kades':
        addGround('#9bd17f');
        addCoop(0, -1.8, 0);
        addSign('KETUA: KADES', -1.7, 1.3, 0.2, '#ffffff', '#11131a', 2.6);
        addSign('PENGAWAS: KADES', 1.7, 1.3, 0.2, '#ffd23f', '#11131a', 2.9);
        addChar('kades', 0, 1.3, 0.5);
        break;
      case 'sign_100':
        addGround('#9bd17f');
        addCoop(0, -1.6, 0);
        addSign('ANGGOTA: 100*', 0, 1.4, 0.3, '#fffbe6', '#d92626', 3.0);
        addChar('sari', -1.6, 1.3, 0);
        addChar('kades', 1.6, 1.3, 1.2);
        break;
      case 'bank':
        addGround('#cbd5e1');
        {
          const b = toonMesh(new THREE.BoxGeometry(3.8, 2.1, 1.6), '#f8fafc');
          b.position.set(0, 1.05, -1.6);
          worldGroup.add(b);
        }
        addSign('BANK', 0, 2.2, -0.7, '#2563eb', '#ffffff', 2.0);
        addChar('bos', -1.3, 1.0, 0);
        addChar('kamu', 1.3, 1.0, 1.5);
        break;
      case 'coins_broken_bridge':
        addGround('#a3b18a');
        for (let i = 0; i < 6; i++) {
          const coin = toonMesh(new THREE.CylinderGeometry(0.35, 0.35, 0.14, 10), '#ffd23f');
          coin.position.set(-2.2 + (i % 3) * 0.65, 0.1 + Math.floor(i / 3) * 0.22, 0.6);
          worldGroup.add(coin);
        }
        {
          const brL = toonMesh(new THREE.BoxGeometry(1.8, 0.25, 1.2), '#8b5e34');
          brL.position.set(1.0, 0.45, -0.3);
          brL.rotation.z = -0.32;
          worldGroup.add(brL);
          const brR = toonMesh(new THREE.BoxGeometry(1.8, 0.25, 1.2), '#8b5e34');
          brR.position.set(2.9, 0.45, -0.3);
          brR.rotation.z = 0.32;
          worldGroup.add(brR);
        }
        addChar('sari', 0.2, 1.6, 0);
        break;
      case 'coins_good_bridge':
        addGround('#8ac971');
        {
          const coin = toonMesh(new THREE.CylinderGeometry(0.35, 0.35, 0.18, 10), '#ffd23f');
          coin.position.set(-1.6, 0.12, 0.7);
          worldGroup.add(coin);
          const br = toonMesh(new THREE.BoxGeometry(3.4, 0.26, 1.2), '#8b5e34');
          br.position.set(1.6, 0.55, -0.2);
          worldGroup.add(br);
        }
        addChar('sari', -0.4, 1.5, 0);
        addChar('kamu', 1.6, 1.5, 1.2);
        break;
      case 'sign_followup':
        addGround('#cbd5e1');
        addSign('TINDAK LANJUT', 0, 1.5, 0, '#ffd23f', '#11131a', 3.2);
        addChar('bos', -1.6, 1.4, 0);
        addChar('kamu', 1.6, 1.4, 1.2);
        break;
      case 'banner_backwards':
        addGround('#a7d479');
        addCoop(0, -0.4, Math.PI);
        addSign('PERESMIAN!', 0, 2.3, 0.9, '#d92626', '#ffffff', 3.2);
        addChar('bos', -1.8, 1.6, 0);
        addChar('sari', 1.8, 1.6, 1.2);
        break;
      case 'coop_queue':
        addGround('#8ac971');
        addCoop(0, -1.0, 0);
        addChar('sari', -0.9, 0.6, 0);
        addChar('kamu', 0, 1.2, 0.8);
        addChar('kades', 0.9, 0.6, 1.6);
        break;
      case 'barracks':
        addGround('#a3a380');
        [-2.4, -1.2, 0, 1.2, 2.4].forEach((x, i) => addChar('manajer', x, 0.6, i * 0.5));
        addSign('BARIS!', 0, 2.0, -1.4, '#1e293b', '#ffd23f', 2.4);
        break;
      case 'palm_field':
      case 'palm_flags':
        addGround('#7cb342');
        [-4, -2, 0, 2, 4].forEach((x, i) => addTree(x, -1.5 - (i % 2) * 0.8, true));
        if (sceneKey === 'palm_flags') {
          [-2, 0, 2].forEach((x) => addSign('PETA', x, 1.0, 0.8, '#22c55e', '#11131a', 1.2));
        }
        addChar('sari', -1.5, 1.8, 0);
        addChar('kamu', 1.5, 1.8, 1.2);
        break;
      case 'palm_barren_sign':
        addGround('#c2a878');
        addTree(-3.5, -1.6, true);
        addTree(3.5, -1.8, true);
        addSign('4,2 JUTA HA!', 0, 1.6, -0.4, '#ffd23f', '#11131a', 3.4);
        addChar('bos', -1.5, 1.4, 0);
        addChar('kamu', 1.5, 1.4, 1.2);
        break;
      case 'palm_dense_bumn':
        addGround('#689f38');
        [-4, -2.5, -1, 0.5, 2, 3.5].forEach((x) => addTree(x, -1.6, true));
        addSign('PT PALMA NUSA RAYA', -1.8, 1.3, 0.5, '#1e3a8a', '#ffffff', 3.0);
        addSign('PEMULIHAN', 2.2, 1.1, 0.5, '#dcfce7', '#14532d', 2.0);
        break;
      case 'palm_truck':
      case 'palm_pp_later':
        addGround('#8d9968');
        [-3.2, 0, 3.2].forEach((x) => addTree(x, -2.2, true));
        addTruck(-1.2, 0.2);
        if (sceneKey === 'palm_pp_later') addSign('PP: MENYUSUL', 0, 1.6, -1.0, '#fee2e2', '#7f1d1d', 3.0);
        break;
      case 'palm_permit_ok':
        addGround('#7cb342');
        [-2.8, 2.8].forEach((x) => addTree(x, -1.6, true));
        addSign('IZIN: LENGKAP', 0, 1.4, 0, '#dcfce7', '#14532d', 3.0);
        addChar('kamu', -1.2, 1.6, 0);
        addChar('bos', 1.2, 1.6, 1.2);
        break;
      case 'palm_food_mandate':
        addGround('#c9b078');
        addSign('JAGUNG / KEDELAI / SINGKONG', 0, 1.5, -0.4, '#ffd23f', '#11131a', 4.4);
        addChar('bos', -1.6, 1.4, 0);
        addChar('kamu', 1.6, 1.4, 1.2);
        break;
      case 'meeting_palm':
        addGround('#7cb342');
        [-3.5, 3.5].forEach((x) => addTree(x, -1.5, true));
        addChar('sari', -1.5, 0.8, 0);
        addChar('kamu', 0, 1.2, 0.9);
        addChar('kades', 1.5, 0.8, 1.7);
        break;
      case 'four_signs':
        addGround('#8d9968');
        addSign('BUMAG', -2.8, 1.3, -0.6, '#1e3a8a', '#ffffff', 1.5);
        addSign('SATGAS', -0.9, 1.5, 0.2, '#11131a', '#ffd23f', 1.7);
        addSign('KOPERASI MITRA', 1.1, 1.2, -0.2, '#d92626', '#ffffff', 2.4);
        addSign('LUAS: ???', 3.1, 1.4, 0.3, '#fffbe6', '#11131a', 1.9);
        addChar('sari', 0, 1.8, 0);
        break;
      case 'kso_truck':
        addGround('#a39168');
        addTruck(0, -0.2);
        addSign('KSO', 0, 1.7, -1.5, '#ffd23f', '#11131a', 1.8);
        addChar('sari', -1.8, 1.6, 0);
        break;
      case 'factory_three':
        scene.background = new THREE.Color('#94a3b8');
        addGround('#7c8b6f');
        addFactory(-3.0, -0.9);
        addFactory(0, -1.3);
        addFactory(3.0, -0.9);
        addChar('sari', -1.3, 1.6, 0);
        addChar('bos', 1.3, 1.6, 1.2);
        break;
      case 'factory_one':
        addGround('#8ac971');
        addFactory(0, -1.2);
        addChar('sari', -1.6, 1.4, 0);
        addChar('kamu', 1.6, 1.4, 1.1);
        break;
      case 'kopdes_truck':
        addGround('#94a3b8');
        addCoop(-2.2, -1.4, 0);
        addTruck(1.2, 0.3, 'KOPDESAJA');
        addChar('sari', -0.5, 1.8, 0);
        break;
      default:
        addGround('#8ac971');
        addCoop(0, -0.5, 0);
        break;
    }
  }, [sceneKey]);

  return (
    <div ref={containerRef} style={{ position: 'absolute', inset: 0 }}>
      {!webglFailed ? (
        <canvas ref={canvasRef} className="gl-canvas" />
      ) : (
        <div className="webgl-fallback">
          <div>Mode teks aktif (WebGL tidak tersedia di perangkat ini).</div>
          <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
            Seluruh cerita dan pilihan tetap berjalan penuh.
          </div>
        </div>
      )}
    </div>
  );
}
