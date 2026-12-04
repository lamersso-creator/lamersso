export class UI {
  moneyEl: HTMLElement; hpEl: HTMLElement; wantedEl: HTMLElement; missionEl: HTMLElement; msgEl: HTMLElement;
  constructor() {
    this.moneyEl = document.getElementById('money')!;
    this.hpEl = document.getElementById('hp')!;
    this.wantedEl = document.getElementById('wanted')!;
    this.missionEl = document.getElementById('mission')!;
    this.msgEl = document.getElementById('msg')!;
  }
  update(player: any, missions: any) {
    this.moneyEl.textContent = Math.floor(player.money).toString();
    this.hpEl.textContent = Math.floor(player.hp).toString();
    this.wantedEl.textContent = '★'.repeat(Math.floor(player.wanted)) || '0';
    this.missionEl.textContent = missions.mission ? missions.mission.text : 'Aucune (M)';
  }
  msg(t: string) { this.msgEl.textContent = t; setTimeout(() => { if (this.msgEl.textContent === t) this.msgEl.textContent = ''; }, 3000); }
}
