import * as THREE from 'three';

export class World {
  scene: any;
  constructor(scene: any) {
    this.scene = scene;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.MeshStandardMaterial({ color: 0xc2a86b }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

    // roads grid
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x444444 });
    for (let i = -400; i <= 400; i += 80) {
      const r = new THREE.Mesh(new THREE.PlaneGeometry(800, 18), roadMat); r.rotation.x = -Math.PI / 2; r.position.set(0, 0.02, i); scene.add(r);
      const r2 = new THREE.Mesh(new THREE.PlaneGeometry(18, 800), roadMat); r2.rotation.x = -Math.PI / 2; r2.position.set(i, 0.02, 0); scene.add(r2);
    }

    // buildings along roads (blocks)
    const colors = [0xb8865b, 0xd9c09a, 0x9e7a5a, 0xc9a87c, 0xe8d4a8];
    for (let bx = -360; bx <= 360; bx += 80) {
      for (let bz = -360; bz <= 360; bz += 80) {
        if (Math.abs(bx) < 40 && Math.abs(bz) < 40) continue;
        // 4 buildings around intersection
        const positions = [[bx+25, bz+25],[bx-25, bz+25],[bx+25, bz-25],[bx-25, bz-25]];
        for (const [x,z] of positions) {
          const w = 12 + Math.random()*8, h = 8 + Math.random()*18, d = 12 + Math.random()*8;
          const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: colors[Math.floor(Math.random()*colors.length)] }));
          m.position.set(x, h/2, z);
          m.castShadow = true; m.receiveShadow = true; scene.add(m);
          // door
          const door = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 3.5), new THREE.MeshStandardMaterial({ color: 0x3a2a1a }));
          door.position.set(x, 1.75, z + d/2 + 0.01); scene.add(door);
          // window
          const win = new THREE.Mesh(new THREE.PlaneGeometry(3, 2), new THREE.MeshStandardMaterial({ color: 0x88ccff, transparent: true, opacity: 0.6 }));
          win.position.set(x, h*0.6, z + d/2 + 0.01); scene.add(win);
        }
      }
    }

    // market stalls
    for (let i = 0; i < 25; i++) {
      const x = (Math.random() - 0.5) * 600, z = (Math.random() - 0.5) * 600;
      const stall = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 4), new THREE.MeshStandardMaterial({ color: 0xcc8844 }));
      stall.position.set(x, 1.5, z); scene.add(stall);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(7, 0.3, 5), new THREE.MeshStandardMaterial({ color: 0xff5533 }));
      roof.position.set(x, 3.2, z); scene.add(roof);
      // goods
      const goods = new THREE.Mesh(new THREE.BoxGeometry(4, 1, 2), new THREE.MeshStandardMaterial({ color: 0x44aa44 }));
      goods.position.set(x, 2.2, z); scene.add(goods);
    }

    // trees sparse
    for (let i = 0; i < 40; i++) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 4), new THREE.MeshStandardMaterial({ color: 0x5a3a1a }));
      const x = (Math.random() - 0.5) * 700, z = (Math.random() - 0.5) * 700;
      trunk.position.set(x, 2, z); scene.add(trunk);
      const leaves = new THREE.Mesh(new THREE.SphereGeometry(3 + Math.random() * 2, 8, 8), new THREE.MeshStandardMaterial({ color: 0x2d5a2d }));
      leaves.position.set(x, 6, z); leaves.castShadow = true; scene.add(leaves);
    }
  }
}
