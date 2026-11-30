import { Component, output } from '@angular/core';

@Component({
  selector: 'app-gate',
  imports: [],
  templateUrl: './gate.html',
  styleUrl: './gate.css',
})
export class Gate {
  readonly open = output<void>();
}
