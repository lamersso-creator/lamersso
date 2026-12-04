export class SaveManager {
  player: any;
  constructor(player: any) { this.player = player; }
  save() { try { localStorage.setItem('gta_africa_save', JSON.stringify({ money: this.player.money, hp: this.player.hp })); } catch (e) {} }
  load() { try { const s = localStorage.getItem('gta_africa_save'); if (s) { const d = JSON.parse(s); this.player.money = d.money ?? 0; this.player.hp = d.hp ?? 100; } } catch (e) {} }
}
