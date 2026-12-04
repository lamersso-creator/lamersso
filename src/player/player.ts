import * as THREE from 'three';

export class Player {
  mesh: any;
  angle = 0;
  hp = 100;
  money = 0;
  wanted = 0;
  inCar: any = null;
  inventory: string[] = [];
  constructor(scene: any) {
    const g = new (THREE as any).Group();
    const skin = new THREE.MeshStandardMaterial({ color: 0xd4a574 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.7), new THREE.MeshStandardMaterial({ color: 0xff3366 }));
    body.position.y = 1.25; g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 8, 8), skin);
    head.position.y = 2.3; g.add(head);
    scene.add(g);
    this.mesh = g;
  }
  update(keys: any, dt: number, world: any, vehicles: any) {
    const speed = this.inCar ? 0 : (keys['shift'] ? 6 : 3);
    let dx = 0, dz = 0;
    if (keys['z'] || keys['w'] || keys['arrowup']) dz -= 1;
    if (keys['s'] || keys['arrowdown']) dz += 1;
    if (keys['q'] || keys['a'] || keys['arrowleft']) dx -= 1;
    if (keys['d'] || keys['arrowright']) dx += 1;
    const len = Math.hypot(dx, dz);
    if (len > 0) {
      const a = Math.atan2(dx, dz);
      this.angle = a;
      if (this.inCar) {
        this.inCar.mesh.position.x += Math.sin(a) * speed * dt * 60 * 1.4;
        this.inCar.mesh.position.z += Math.cos(a) * speed * dt * 60 * 1.4;
        this.inCar.mesh.rotation.y = a;
        this.mesh.position.copy(this.inCar.mesh.position);
      } else {
        this.mesh.position.x += Math.sin(a) * speed * dt * 60 * 0.5;
        this.mesh.position.z += Math.cos(a) * speed * dt * 60 * 0.5;
        this.mesh.rotation.y = a;
      }
    }
    const W = 400;
    this.mesh.position.x = Math.max(-W, Math.min(W, this.mesh.position.x));
    this.mesh.position.z = Math.max(-W, Math.min(W, this.mesh.position.z));
    if (keys['e']) { keys['e'] = false;
      if (this.inCar) { this.inCar = null; }
      else {
        const v = vehicles.nearest(this.mesh.position, 10);
        if (v) this.inCar = v;
      }
    }
    if (keys[' ']) { keys[' '] = false; this.wanted = Math.min(5, this.wanted + 0.05); }
    if (keys['m']) { keys['m'] = false; }
    this.wanted = Math.max(0, this.wanted - 0.001);
  }
}
