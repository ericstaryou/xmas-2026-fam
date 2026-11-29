import { Injectable, signal } from '@angular/core';
import { EVENT } from './config';

/**
 * Soft, instrumental "Silent Night" (public domain) played as a music box with a
 * warm pad underneath. Generated live with the Web Audio API, so there is no
 * audio file to host and no singing.
 *
 * Want a real recording instead? Drop an mp3 at public/assets/music.mp3 and it
 * will be used automatically.
 */

// [midi note, length in eighth-notes]
type N = [number, number];
const G4 = 67, A4 = 69, B4 = 71, C5 = 72, D5 = 74, E5 = 76, Fs5 = 78, E4 = 64, Fs4 = 66, D4 = 62;

const MELODY: N[] = [
  [G4, 3], [A4, 1], [G4, 2], [E4, 6],
  [G4, 3], [A4, 1], [G4, 2], [E4, 6],
  [D5, 3], [D5, 1], [B4, 2], [C5, 3], [C5, 1], [G4, 2],
  [A4, 3], [C5, 1], [B4, 1], [A4, 1], [G4, 3], [A4, 1], [G4, 2], [E4, 6],
  [A4, 3], [C5, 1], [B4, 1], [A4, 1], [G4, 3], [A4, 1], [G4, 2], [E4, 6],
  [D5, 3], [D5, 1], [Fs5, 2], [D5, 3], [B4, 3],
  [C5, 3], [E5, 3], [G4, 2], [E4, 1], [G4, 1], [Fs4, 1], [D4, 1], [G4, 6],
];
// chord root (midi) per bar, 17 bars
const BASS = [43, 43, 43, 43, 43, 48, 50, 43, 43, 50, 43, 43, 50, 43, 48, 43, 43];

const EIGHTH = 0.34; // seconds, slow and cozy
const BAR = 6 * EIGHTH;
const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

@Injectable({ providedIn: 'root' })
export class MusicService {
  readonly playing = signal(false);

  private ctx?: AudioContext;
  private master?: GainNode;
  private audioEl?: HTMLAudioElement;
  private timer?: number;
  private useFile: boolean | undefined;
  private sc?: any; // SoundCloud widget, when a soundcloudUrl is configured
  private scReady = false;

  constructor() {
    // Prepare in advance so that play() runs straight inside the user's tap
    // (browsers only allow sound that starts from a tap).
    if (EVENT.soundcloudUrl) void this.loadSoundCloud();
    else void this.fileExists().then((ok) => (this.useFile = ok));
  }

  start(): void {
    if (this.playing()) return;

    if (EVENT.soundcloudUrl) {
      if (this.sc && this.scReady) this.sc.play();
      else this.scPlayWhenReady = true; // widget still loading: play as soon as it is ready
      this.playing.set(true);
      // iPhones refuse to let a page start a SoundCloud embed from its own button.
      // If nothing is playing shortly after the tap, show the SoundCloud player so
      // the guest can press its own play button (that tap is always allowed).
      window.setTimeout(() => {
        if (this.playing() && !this.scPlaying) this.showScPlayer(true);
      }, 1500);
      return;
    }

    if (this.useFile) {
      this.audioEl ??= Object.assign(new Audio('assets/music.mp3'), { loop: true, volume: 0.5 });
      void this.audioEl.play().catch(() => undefined);
    } else {
      this.ctx ??= this.buildGraph();
      void this.ctx.resume();
      this.master!.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master!.gain.setValueAtTime(this.master!.gain.value, this.ctx.currentTime);
      this.master!.gain.linearRampToValueAtTime(0.7, this.ctx.currentTime + 3);
      this.loop();
    }
    this.playing.set(true);
  }

  stop(): void {
    if (!this.playing()) return;
    this.scPlayWhenReady = false;
    this.sc?.pause();
    this.audioEl?.pause();
    if (this.ctx && this.master) {
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(this.master.gain.value, t);
      this.master.gain.linearRampToValueAtTime(0, t + 0.6);
      window.clearTimeout(this.timer);
      window.setTimeout(() => this.ctx?.suspend(), 700);
    }
    this.playing.set(false);
  }

  toggle(): void {
    this.playing() ? this.stop() : this.start();
  }

  // ---------- SoundCloud ----------
  private scPlayWhenReady = false;
  private scPlaying = false;
  private scFrame?: HTMLIFrameElement;

  private showScPlayer(visible: boolean): void {
    const f = this.scFrame;
    if (!f) return;
    f.style.cssText = visible
      ? 'position:fixed;left:12px;right:72px;bottom:12px;height:80px;width:auto;z-index:45;border:0;border-radius:12px;box-shadow:0 4px 16px rgba(59,47,38,.3)'
      : 'position:fixed;bottom:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;border:0';
  }

  private async loadSoundCloud(): Promise<void> {
    await new Promise<void>((resolve, reject) => {
      if ((window as any).SC) return resolve();
      const el = document.createElement('script');
      el.src = 'https://w.soundcloud.com/player/api.js';
      el.onload = () => resolve();
      el.onerror = () => reject(new Error('SoundCloud API failed to load'));
      document.head.appendChild(el);
    }).catch(() => undefined);
    const SC = (window as any).SC;
    if (!SC) return;

    // kept on-screen (but invisible) because some browsers won't play hidden iframes
    const iframe = document.createElement('iframe');
    iframe.allow = 'autoplay';
    iframe.setAttribute('aria-hidden', 'true');
    iframe.tabIndex = -1;
    iframe.style.cssText = 'position:fixed;bottom:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;border:0';
    iframe.src =
      'https://w.soundcloud.com/player/?url=' + encodeURIComponent(EVENT.soundcloudUrl) +
      '&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&visual=false';
    document.body.appendChild(iframe);
    this.scFrame = iframe;

    this.sc = SC.Widget(iframe);
    this.sc.bind(SC.Widget.Events.READY, () => {
      this.scReady = true;
      this.sc.setVolume(55);
      if (this.scPlayWhenReady) this.sc.play();
    });
    this.sc.bind(SC.Widget.Events.PLAY, () => {
      this.scPlaying = true;
      this.playing.set(true);
      this.showScPlayer(false);
    });
    this.sc.bind(SC.Widget.Events.PAUSE, () => (this.scPlaying = false));
    // loop a single track forever (a playlist, '/sets/', moves on by itself)
    if (!EVENT.soundcloudUrl.includes('/sets/')) {
      this.sc.bind(SC.Widget.Events.FINISH, () => {
        this.sc.seekTo(0);
        this.sc.play();
      });
    }
  }

  private async fileExists(): Promise<boolean> {
    try {
      const r = await fetch('assets/music.mp3', { method: 'HEAD' });
      return r.ok && (r.headers.get('content-type') ?? '').startsWith('audio');
    } catch {
      return false;
    }
  }

  // ---------- synthesis ----------
  private buildGraph(): AudioContext {
    const ctx = new AudioContext();
    this.master = ctx.createGain();
    this.master.gain.value = 0;

    // simple generated reverb
    const len = ctx.sampleRate * 3.2;
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    const reverb = ctx.createConvolver();
    reverb.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = 0.38;
    const dry = ctx.createGain();
    dry.gain.value = 0.8;

    this.bus = ctx.createGain();
    this.bus.connect(dry).connect(this.master);
    this.bus.connect(reverb).connect(wet).connect(this.master);
    this.master.connect(ctx.destination);
    return ctx;
  }
  private bus?: GainNode;

  private loop(): void {
    window.clearTimeout(this.timer);
    const ctx = this.ctx!;
    const t0 = ctx.currentTime + 0.15;
    let t = t0;
    for (const [midi, len] of MELODY) {
      this.bell(midi, t, Math.min(len * EIGHTH + 1.4, 3.2), 0.26);
      t += len * EIGHTH;
    }
    const bars = MELODY.reduce((s, [, l]) => s + l, 0) / 6;
    for (let b = 0; b < bars; b++) {
      const root = BASS[b % BASS.length];
      const bt = t0 + b * BAR;
      this.pad(root, bt, BAR + 0.8);
      this.bell(root - 12, bt, 2.4, 0.16);
    }
    const total = bars * BAR + 3; // gentle pause before it repeats
    this.timer = window.setTimeout(() => this.playing() && this.loop(), (total - 0.5) * 1000);
  }

  /** music-box style bell: sine + inharmonic partial, fast attack, long decay */
  private bell(midi: number, when: number, dur: number, vol: number): void {
    const ctx = this.ctx!;
    const f = mtof(midi);
    [[1, 1], [2.01, 0.28], [4.2, 0.08]].forEach(([mult, amp]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f * mult;
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(vol * amp, when + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, when + dur / (mult > 1 ? 2.2 : 1));
      o.connect(g).connect(this.bus!);
      o.start(when);
      o.stop(when + dur + 0.1);
    });
  }

  /** warm, slow-swelling triad pad */
  private pad(root: number, when: number, dur: number): void {
    const ctx = this.ctx!;
    [root + 12, root + 16, root + 19].forEach((m) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 700;
      o.type = 'triangle';
      o.frequency.value = mtof(m);
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(0.05, when + dur * 0.4);
      g.gain.linearRampToValueAtTime(0, when + dur);
      o.connect(lp).connect(g).connect(this.bus!);
      o.start(when);
      o.stop(when + dur + 0.1);
    });
  }
}
