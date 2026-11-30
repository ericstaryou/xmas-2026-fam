import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { EVENT, LINKS } from '../../config';

@Component({
  selector: 'app-directions',
  imports: [],
  templateUrl: './directions.html',
  styleUrl: './directions.css',
})
export class Directions {
  protected readonly event = EVENT;
  protected readonly links = LINKS;
  protected readonly mapSrc = inject(DomSanitizer).bypassSecurityTrustResourceUrl(LINKS.embed);
}
