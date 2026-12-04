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
window.addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function ui_placeholder() { return ui; }

let last = performance.now();
function loop() {
  const now = performance.now();
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  player.update(keys, dt, world, vehicles);
  vehicles.update(dt, player);
  ai.update(dt, player, vehicles);
  missions.update(dt);
  ui.update(player, missions);
  // camera follow
  const p = player.mesh.position;
  const ang = player.angle;
  camera.position.set(p.x - Math.sin(ang) * 18, 12, p.z - Math.cos(ang) * 18);
  camera.lookAt(p.x, 1.5, p.z);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
loop();

// save on unload
window.addEventListener('beforeunload', () => save.save());
save.load();
