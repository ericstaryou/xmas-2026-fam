import { Component } from '@angular/core';

@Component({
  selector: 'app-what-to-bring',
  imports: [],
  templateUrl: './what-to-bring.html',
  styleUrl: './what-to-bring.css',
})
export class WhatToBring {
  protected readonly bring = [
    { icon: '🏊', title: 'Swimwear & a change of clothes', text: 'We’ll be swimming with the little boy, so come ready to get wet!' },
    { icon: '🍪', title: 'Some light snacks', text: 'Only if you want to. Nibbles to share are always welcome.' },
    { icon: '🎄', title: 'Your holiday spirit!', text: 'Bring the smiles, the laughter and the Christmas cheer.' },
  ];
}
