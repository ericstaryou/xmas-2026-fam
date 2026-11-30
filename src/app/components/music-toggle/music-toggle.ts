import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { MusicService } from '../../music.service';

@Component({
  selector: 'app-music-toggle',
  imports: [],
  templateUrl: './music-toggle.html',
  styleUrl: './music-toggle.css',
})
export class MusicToggle {
  /** true once the guest has opened the invitation */
  readonly opened = input.required<boolean>();

  protected readonly music = inject(MusicService);
  private readonly hintDelayPassed = signal(false);

  /** show the bouncing "Play me" hint when the phone has blocked the music (e.g. iPhone) */
  protected readonly hinting = computed(
    () => this.hintDelayPassed() && !this.music.everPlayed() && !this.music.playing(),
  );

  constructor() {
    effect((onCleanup) => {
      if (!this.opened()) return;
      const t = window.setTimeout(() => this.hintDelayPassed.set(true), 1500);
      onCleanup(() => clearTimeout(t));
    });
  }
}
