export class MissionManager {
  player: any;
  ui: any;
  mission: any = null;
  idx = 0;
  missions = [
    { text: 'Livrer le colis au marche', target: { x: 100, z: -100 }, reward: 5000 },
    { text: 'Aller au village', target: { x: -200, z: 200 }, reward: 3000 },
  ];
  constructor(player: any, ui: any) { this.player = player; this.ui = ui; }
  start() {
    const m = this.missions[this.idx % this.missions.length];
    this.mission = { ...m, done: false, timer: 0 };
    this.idx++;
    if (this.ui) this.ui.msg('Mission: ' + m.text);
  }
  update(dt: number) {
    if (!this.mission) return;
    this.mission.timer += dt * 60;
    if (this.mission.target) {
      const d = Math.hypot(this.player.mesh.position.x - this.mission.target.x, this.player.mesh.position.z - this.mission.target.z);
      if (d < 10) {
        this.mission.done = true;
        this.player.money += this.mission.reward;
        if (this.ui) this.ui.msg('Mission complete! +' + this.mission.reward);
        this.mission = null;
      }
    }
  }
}
