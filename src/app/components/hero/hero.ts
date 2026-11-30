import { Component } from '@angular/core';
import { EVENT } from '../../config';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly event = EVENT;

  /** falling snow flakes, each with its own size / speed / position */
  protected readonly flakes = Array.from({ length: 34 }, (_, i) => ({
    left: (i * 29 + (i % 5) * 7) % 100,
    size: 3 + ((i * 7) % 5),
    dur: 9 + ((i * 3) % 9),
    delay: -((i * 5) % 14),
    drift: ((i % 7) - 3) * 6,
  }));
}
