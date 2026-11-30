import { Component, computed, OnDestroy, signal } from '@angular/core';
import { CALENDAR, END_TIME, START_TIME } from '../../config';

@Component({
  selector: 'app-countdown',
  imports: [],
  templateUrl: './countdown.html',
  styleUrl: './countdown.css',
})
export class Countdown implements OnDestroy {
  protected readonly googleCal = CALENDAR.google;

  private readonly now = signal(Date.now());
  private readonly tick = window.setInterval(() => this.now.set(Date.now()), 1000);

  protected readonly countdown = computed(() => {
    const ms = START_TIME - this.now();
    if (ms <= 0) return { over: true, live: this.now() < END_TIME, parts: [] as { n: string; l: string }[] };
    const t = Math.floor(ms / 1000);
    const p2 = (n: number) => String(n).padStart(2, '0');
    return {
      over: false,
      live: false,
      parts: [
        { n: String(Math.floor(t / 86400)), l: 'Days' },
        { n: p2(Math.floor((t % 86400) / 3600)), l: 'Hours' },
        { n: p2(Math.floor((t % 3600) / 60)), l: 'Minutes' },
        { n: p2(t % 60), l: 'Seconds' },
      ],
    };
  });

  ngOnDestroy(): void {
    clearInterval(this.tick);
  }

  protected downloadIcs(): void {
    const blob = new Blob([CALENDAR.ics()], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'christmas-eve-dinner.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
}
