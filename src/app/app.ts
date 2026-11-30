import { Component, inject, signal } from '@angular/core';
import { Countdown } from './components/countdown/countdown';
import { Directions } from './components/directions/directions';
import { Divider } from './components/divider/divider';
import { Gate } from './components/gate/gate';
import { GuestEntry } from './components/guest-entry/guest-entry';
import { Hero } from './components/hero/hero';
import { MusicToggle } from './components/music-toggle/music-toggle';
import { SiteFooter } from './components/site-footer/site-footer';
import { WhatToBring } from './components/what-to-bring/what-to-bring';
import { MusicService } from './music.service';

@Component({
  selector: 'app-root',
  imports: [Gate, MusicToggle, Hero, Countdown, Directions, GuestEntry, WhatToBring, SiteFooter, Divider],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly music = inject(MusicService);
  protected readonly opened = signal(false);

  constructor() {
    // always start at the top, even after a refresh
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }

  protected open(): void {
    this.opened.set(true);
    this.music.start(); // must run inside the guest's tap
    window.scrollTo(0, 0);
  }
}
