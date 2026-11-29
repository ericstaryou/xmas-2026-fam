import { Component, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { CONTACT, EVENT, LINKS } from './config';
import { MusicService } from './music.service';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly event = EVENT;
  protected readonly links = LINKS;
  protected readonly contact = CONTACT;
  protected readonly music = inject(MusicService);
  protected readonly mapSrc = inject(DomSanitizer).bypassSecurityTrustResourceUrl(LINKS.embed);
  protected readonly opened = signal(false);
  /** shown ~1.5s after opening if the phone blocked the music (e.g. iPhone) */
  protected readonly showHint = signal(false);

  constructor() {
    // always start at the top, even after a refresh
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }

  /** falling snow flakes, each with its own size / speed / position */
  protected readonly flakes = Array.from({ length: 34 }, (_, i) => ({
    left: (i * 29 + (i % 5) * 7) % 100,
    size: 3 + ((i * 7) % 5),
    dur: 9 + ((i * 3) % 9),
    delay: -((i * 5) % 14),
    drift: ((i % 7) - 3) * 6,
  }));

  protected readonly steps = [
    {
      title: 'I’ll send you a QR code',
      text: 'A personal guest QR code will be sent to you before the day. Please save it or screenshot it so it opens even without signal.',
    },
    {
      title: 'Show it at the guard house',
      text: 'When you arrive, tell the guard you are a guest and show your QR code. They will scan it.',
    },
    {
      title: 'Get your visitor parking',
      text: 'Once scanned, the guard will assign you a visitor parking lot. No need to look for one yourself.',
    },
    {
      title: 'Text us your parking floor',
      text: 'Guests can’t take the lift up on their own. After you park, message us which floor you’re on and we’ll come down to meet you there.',
    },
    {
      title: 'Head up to the party',
      text: 'We’ll bring you up and the party can begin. Dinner is from 3pm onwards.',
    },
  ];

  protected readonly bring = [
    { icon: '🏊', title: 'Swimwear & a change of clothes', text: 'We’ll be swimming with the little boy, so come ready to get wet!' },
    { icon: '🍪', title: 'Some light snacks', text: 'Only if you want to. Nibbles to share are always welcome.' },
    { icon: '🎄', title: 'Your holiday spirit!', text: 'Bring the smiles, the laughter and the Christmas cheer.' },
  ];

  protected open(): void {
    this.opened.set(true);
    this.music.start();
    window.scrollTo(0, 0);
    window.setTimeout(() => this.showHint.set(true), 1500);
  }
}
