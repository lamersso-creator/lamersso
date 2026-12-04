import * as THREE from 'three';

export class VehicleManager {
  scene: any;
  cars: any[] = [];
  constructor(scene: any, world: any) {
    this.scene = scene;
    const colors = [0xff3333, 0x3366ff, 0xffcc00, 0xffffff, 0x222222, 0x00cc66, 0xff8800];
    for (let i = 0; i < 25; i++) {
      const g = new (THREE as any).Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.6, 2.2), new THREE.MeshStandardMaterial({ color: colors[i % colors.length] }));
      body.position.y = 1; g.add(body);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.2, 2), new THREE.MeshStandardMaterial({ color: 0x88ccff, transparent: true, opacity: 0.7 }));
      cabin.position.set(0, 2.2, 0); g.add(cabin);
      g.position.set((Math.random() - 0.5) * 700, 0, (Math.random() - 0.5) * 700);
      g.rotation.y = Math.random() * Math.PI * 2;
      scene.add(g);
      this.cars.push({ mesh: g, speed: 0, angle: g.rotation.y, ai: Math.random() < 0.7 });
    }
  }
  nearest(pos: any, r: number) {
    let best: any = null, bd = r;
    for (const c of this.cars) {
      const d = Math.hypot(c.mesh.position.x - pos.x, c.mesh.position.z - pos.z);
      if (d < bd) { bd = d; best = c; }
    }
    return best;
  }
  update(dt: number, player: any) {
    for (const c of this.cars) {
      if (c.ai && c !== player.inCar) {
        c.angle += (Math.random() - 0.5) * 0.04;
        c.mesh.position.x += Math.sin(c.angle) * 2 * dt * 60 * 0.4;
        c.mesh.position.z += Math.cos(c.angle) * 2 * dt * 60 * 0.4;
        c.mesh.rotation.y = c.angle;
        if (Math.abs(c.mesh.position.x) > 390) c.angle = Math.PI - c.angle;
        if (Math.abs(c.mesh.position.z) > 390) c.angle = -c.angle;
      }
    }
  }
}
