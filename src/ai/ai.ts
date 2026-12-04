import * as THREE from 'three';

export class AIManager {
  scene: any;
  humans: any[] = [];
  constructor(scene: any, world: any) {
    this.scene = scene;
    const skin = new THREE.MeshStandardMaterial({ color: 0xd4a574 });
    const shirts = [0xff5555, 0x55ff55, 0x5555ff, 0xffff55, 0xff55ff];
    for (let i = 0; i < 40; i++) {
      const g = new (THREE as any).Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.6), new THREE.MeshStandardMaterial({ color: shirts[i % shirts.length] }));
      body.position.y = 1.2; g.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), skin);
      head.position.y = 2.2; g.add(head);
      g.position.set((Math.random() - 0.5) * 700, 0, (Math.random() - 0.5) * 700);
      g.rotation.y = Math.random() * Math.PI * 2;
      scene.add(g);
      this.humans.push({ mesh: g, angle: g.rotation.y, speed: 1 + Math.random(), timer: Math.random() * 200 });
    }
  }
  update(dt: number, player: any, vehicles: any) {
    for (const h of this.humans) {
      h.timer -= dt * 60;
      if (h.timer <= 0) { h.angle = Math.random() * Math.PI * 2; h.timer = 80 + Math.random() * 160; }
      h.mesh.position.x += Math.sin(h.angle) * h.speed * dt * 60 * 0.3;
      h.mesh.position.z += Math.cos(h.angle) * h.speed * dt * 60 * 0.3;
      h.mesh.rotation.y = h.angle;
      if (Math.abs(h.mesh.position.x) > 390) h.angle = Math.PI - h.angle;
      if (Math.abs(h.mesh.position.z) > 390) h.angle = -h.angle;
    }
  }
}
