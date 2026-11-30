import { Component } from '@angular/core';
import { CONTACT, EVENT } from '../../config';

@Component({
  selector: 'app-guest-entry',
  imports: [],
  templateUrl: './guest-entry.html',
  styleUrl: './guest-entry.css',
})
export class GuestEntry {
  protected readonly event = EVENT;
  protected readonly contact = CONTACT;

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
}
