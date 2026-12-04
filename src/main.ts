import * as THREE from 'three';
import { Player } from './player/player';
import { World } from './world/world';
import { VehicleManager } from './vehicles/vehicles';
import { AIManager } from './ai/ai';
import { MissionManager } from './missions/missions';
import { UI } from './interface/ui';
import { AudioManager } from './audio/audio';
import { SaveManager } from './save/save';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 120, 500);

const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);

const sun = new THREE.DirectionalLight(0xffffff, 1.2);
sun.position.set(100, 200, 100);
sun.castShadow = true;
scene.add(sun);
scene.add(new THREE.AmbientLight(0xffffff, 0.5));

const world = new World(scene);
const player = new Player(scene);
const vehicles = new VehicleManager(scene, world);
const ai = new AIManager(scene, world);
const ui = new UI();
const missions = new MissionManager(player, ui);
const audio = new AudioManager();
const save = new SaveManager(player);

const keys: Record<string, boolean> = {};
window.addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
  if (e.key.toLowerCase() === 'm') { if (!missions.mission) missions.start(); }
  if (e.key === ' ') { e.preventDefault(); }
});
window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// bullets
const bullets: any[] = [];
const bulletGeo = new THREE.SphereGeometry(0.2, 6, 6);
const bulletMat = new THREE.MeshBasicMaterial({ color: 0xffff00 });

// police
const police: any[] = [];
function spawnPolice() {
  if (police.length < Math.ceil(player.wanted * 2)) {
    const g = new (THREE as any).Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.6, 2.2), new THREE.MeshStandardMaterial({ color: 0x1a3cff }));
    body.position.y = 1; g.add(body);
    g.position.set(player.mesh.position.x + (Math.random() - 0.5) * 120, 0, player.mesh.position.z + (Math.random() - 0.5) * 120);
    scene.add(g);
    police.push({ mesh: g, speed: 5 });
  }
}

// rain
const rain: any[] = [];
for (let i = 0; i < 400; i++) {
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2), new THREE.MeshBasicMaterial({ color: 0xaaccff, transparent: true, opacity: 0.5 }));
  r.position.set((Math.random() - 0.5) * 800, Math.random() * 80 + 20, (Math.random() - 0.5) * 800);
  scene.add(r);
  rain.push(r);
}

// day/night
let dayTime = 0;
const minimap = document.getElementById('minimap') as HTMLCanvasElement;
const mctx = minimap.getContext('2d')!;

let last = performance.now();
function loop() {
  const now = performance.now();
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;

  // shooting
  if (keys[' ']) {
    keys[' '] = false;
    const b = new THREE.Mesh(bulletGeo, bulletMat);
    b.position.set(player.mesh.position.x, 1.5, player.mesh.position.z);
    scene.add(b);
    bullets.push({ mesh: b, vx: Math.sin(player.angle) * 14, vz: Math.cos(player.angle) * 14, life: 50 });
    player.wanted = Math.min(5, player.wanted + 0.05);
  }

  player.update(keys, dt, world, vehicles);
  // sync inCar position if needed
  if (player.inCar) {
    player.mesh.position.copy(player.inCar.mesh.position);
  }
  vehicles.update(dt, player);
  ai.update(dt, player, vehicles);
  missions.update(dt);
  ui.update(player, missions);

  // police spawn & chase
  if (player.wanted > 0) spawnPolice();
  for (const p of police) {
    const a = Math.atan2(player.mesh.position.x - p.mesh.position.x, player.mesh.position.z - p.mesh.position.z);
    p.mesh.position.x += Math.sin(a) * p.speed * dt * 60 * 0.4;
    p.mesh.position.z += Math.cos(a) * p.speed * dt * 60 * 0.4;
    p.mesh.rotation.y = a;
    const d = Math.hypot(p.mesh.position.x - player.mesh.position.x, p.mesh.position.z - player.mesh.position.z);
    if (d < 3) {
      player.hp -= 1 * dt * 60;
      if (player.hp <= 0) {
        player.hp = 100; player.mesh.position.set(0, 0, 0); player.wanted = 0;
        police.forEach((pp: any) => scene.remove(pp.mesh)); police.length = 0;
        ui.msg('WASTED');
      }
    }
  }
  player.wanted = Math.max(0, player.wanted - 0.001);

  // bullets update
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.mesh.position.x += b.vx * dt * 60 * 0.4;
    b.mesh.position.z += b.vz * dt * 60 * 0.4;
    b.life -= dt * 60;
    if (b.life <= 0) { scene.remove(b.mesh); bullets.splice(i, 1); continue; }
    for (let j = police.length - 1; j >= 0; j--) {
      const p = police[j];
      if (Math.hypot(p.mesh.position.x - b.mesh.position.x, p.mesh.position.z - b.mesh.position.z) < 3) {
        scene.remove(p.mesh); police.splice(j, 1);
        scene.remove(b.mesh); bullets.splice(i, 1);
        player.money += 500; player.wanted = Math.min(5, player.wanted + 0.2);
        break;
      }
    }
  }

  // rain
  for (const r of rain) {
    r.position.y -= 40 * dt;
    if (r.position.y < 0) { r.position.y = 80 + Math.random() * 20; r.position.x = (Math.random() - 0.5) * 800; r.position.z = (Math.random() - 0.5) * 800; }
  }

  // day/night
  dayTime += dt * 0.05;
  const t = (Math.sin(dayTime) + 1) / 2;
  const sky = new THREE.Color().setHSL(0.55, 0.6, 0.3 + 0.4 * t);
  scene.background = sky;
  scene.fog = new THREE.Fog(sky, 120, 500);
  sun.intensity = 0.4 + 1.0 * t;

  // camera follow
  const p = player.mesh.position;
  camera.position.set(p.x - Math.sin(player.angle) * 18, 12, p.z - Math.cos(player.angle) * 18);
  camera.lookAt(p.x, 1.5, p.z);

  // minimap
  mctx.fillStyle = '#1a3a1a'; mctx.fillRect(0, 0, 160, 160);
  const s = 160 / 800;
  mctx.fillStyle = '#888';
  // buildings approximated: draw player & police
  mctx.fillStyle = '#ff3366'; mctx.fillRect(p.x * s + 80 - 2, p.z * s + 80 - 2, 4, 4);
  mctx.fillStyle = '#1a3cff';
  for (const pp of police) { mctx.fillRect(pp.mesh.position.x * s + 80 - 2, pp.mesh.position.z * s + 80 - 2, 4, 4); }
  if (missions.mission && missions.mission.target) {
    mctx.fillStyle = '#00ff00';
    mctx.fillRect(missions.mission.target.x * s + 80 - 2, missions.mission.target.z * s + 80 - 2, 4, 4);
  }

  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
loop();

window.addEventListener('beforeunload', () => save.save());
save.load();
