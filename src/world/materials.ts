import * as THREE from 'three';

function makeCanvas(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d')!;
  draw(ctx);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function concreteTexture() {
  const map = makeCanvas(256, 256, (ctx) => {
    ctx.fillStyle = '#c9b89a'; ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2000; i++) {
      ctx.fillStyle = `rgba(${180+Math.random()*40},${160+Math.random()*30},${120+Math.random()*30},0.4)`;
      ctx.fillRect(Math.random()*256, Math.random()*256, 2+Math.random()*4, 2+Math.random()*4);
    }
  });
  map.repeat.set(4, 4);
  const rough = makeCanvas(256, 256, (ctx) => {
    ctx.fillStyle = '#888'; ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1500; i++) {
      const v = 100 + Math.random() * 100;
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(Math.random()*256, Math.random()*256, 3, 3);
    }
  });
  rough.repeat.set(4, 4);
  return new THREE.MeshStandardMaterial({ map, roughnessMap: rough, roughness: 0.85 });
}

export function asphaltTexture() {
  const map = makeCanvas(256, 256, (ctx) => {
    ctx.fillStyle = '#3a3a3a'; ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3000; i++) {
      const v = 40 + Math.random() * 30;
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(Math.random()*256, Math.random()*256, 1+Math.random()*2, 1+Math.random()*2);
    }
    // cracks
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random()*256, Math.random()*256);
      ctx.lineTo(Math.random()*256, Math.random()*256);
      ctx.stroke();
    }
  });
  map.repeat.set(8, 8);
  return new THREE.MeshStandardMaterial({ map, roughness: 0.95 });
}

export function brickTexture() {
  const map = makeCanvas(256, 256, (ctx) => {
    ctx.fillStyle = '#b86a4a'; ctx.fillRect(0, 0, 256, 256);
    // mortar
    ctx.fillStyle = '#9a8a7a';
    for (let y = 0; y < 256; y += 16) {
      ctx.fillRect(0, y, 256, 2);
    }
    for (let x = 0; x < 256; x += 32) {
      ctx.fillRect(x, 0, 2, 256);
    }
    // brick color variation
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(${150+Math.random()*60},${80+Math.random()*40},${50+Math.random()*30},0.3)`;
      ctx.fillRect(Math.random()*256, Math.random()*256, 20, 10);
    }
  });
  map.repeat.set(3, 3);
  return new THREE.MeshStandardMaterial({ map, roughness: 0.8 });
}

export function woodTexture() {
  const map = makeCanvas(256, 256, (ctx) => {
    ctx.fillStyle = '#8b5a2b'; ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 12; i++) {
      ctx.strokeStyle = `rgba(${60+Math.random()*40},${30+Math.random()*20},${10+Math.random()*10},0.6)`;
      ctx.lineWidth = 2 + Math.random() * 3;
      ctx.beginPath();
      const y = Math.random() * 256;
      ctx.moveTo(0, y);
      for (let x = 0; x <= 256; x += 4) {
        ctx.lineTo(x, y + Math.sin(x * 0.05) * 6);
      }
      ctx.stroke();
    }
  });
  map.repeat.set(2, 2);
  return new THREE.MeshStandardMaterial({ map, roughness: 0.7 });
}

export function metalTexture() {
  const map = makeCanvas(128, 128, (ctx) => {
    const g = ctx.createLinearGradient(0, 0, 128, 128);
    g.addColorStop(0, '#aaaaaa'); g.addColorStop(1, '#777777');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 200; i++) {
      ctx.fillStyle = `rgba(${200+Math.random()*55},${200+Math.random()*55},${200+Math.random()*55},0.2)`;
      ctx.fillRect(Math.random()*128, Math.random()*128, 2, 2);
    }
  });
  return new THREE.MeshStandardMaterial({ map, metalness: 0.6, roughness: 0.4 });
}

export function glassTexture() {
  return new THREE.MeshStandardMaterial({ color: 0x88ccff, transparent: true, opacity: 0.4, metalness: 0.5, roughness: 0.05 });
}

export function redEarthTexture() {
  const map = makeCanvas(256, 256, (ctx) => {
    ctx.fillStyle = '#a0522d'; ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2000; i++) {
      const v = 120 + Math.random() * 60;
      ctx.fillStyle = `rgba(${v},${v*0.6},${v*0.4},0.4)`;
      ctx.fillRect(Math.random()*256, Math.random()*256, 2, 2);
    }
  });
  map.repeat.set(6, 6);
  return new THREE.MeshStandardMaterial({ map, roughness: 0.95 });
}
