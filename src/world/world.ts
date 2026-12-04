import * as THREE from 'three';

export class World {
  scene: any;
  constructor(scene: any) {
    this.scene = scene;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.MeshStandardMaterial({ color: 0xc2a86b }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
    // grass patches
    for (let i = 0; i < 40; i++) {
      const g = new THREE.Mesh(new THREE.PlaneGeometry(30 + Math.random() * 50, 30 + Math.random() * 50), new THREE.MeshStandardMaterial({ color: 0x8fb06b }));
      g.rotation.x = -Math.PI / 2;
      g.position.set((Math.random() - 0.5) * 700, 0.01, (Math.random() - 0.5) * 700);
      scene.add(g);
    }
    // roads
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x444444 });
    for (let i = -400; i <= 400; i += 80) {
      const r = new THREE.Mesh(new THREE.PlaneGeometry(800, 16), roadMat); r.rotation.x = -Math.PI / 2; r.position.set(0, 0.02, i); scene.add(r);
      const r2 = new THREE.Mesh(new THREE.PlaneGeometry(16, 800), roadMat); r2.rotation.x = -Math.PI / 2; r2.position.set(i, 0.02, 0); scene.add(r2);
    }
    // buildings
    const colors = [0xb8865b, 0xd9c09a, 0x9e7a5a, 0xc9a87c];
    for (let i = 0; i < 60; i++) {
      const w = 8 + Math.random() * 16, h = 6 + Math.random() * 20, d = 8 + Math.random() * 16;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: colors[i % colors.length] }));
      m.position.set((Math.random() - 0.5) * 700, h / 2, (Math.random() - 0.5) * 700);
      m.castShadow = true; m.receiveShadow = true; scene.add(m);
    }
    // trees
    for (let i = 0; i < 80; i++) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 4), new THREE.MeshStandardMaterial({ color: 0x5a3a1a }));
      const x = (Math.random() - 0.5) * 700, z = (Math.random() - 0.5) * 700;
      trunk.position.set(x, 2, z); scene.add(trunk);
      const leaves = new THREE.Mesh(new THREE.SphereGeometry(3 + Math.random() * 2, 8, 8), new THREE.MeshStandardMaterial({ color: 0x2d5a2d }));
      leaves.position.set(x, 6, z); leaves.castShadow = true; scene.add(leaves);
    }
  }
}
