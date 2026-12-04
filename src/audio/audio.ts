export class AudioManager {
  ctx: AudioContext | null = null;
  constructor() { try { this.ctx = new (window as any).AudioContext(); } catch (e) {} }
  beep() {}
}
