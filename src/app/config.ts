/**
 * Everything you might want to tweak lives here.
 *
 * MAP LOCATION: for a pin that lands exactly on your building, replace
 * `mapQuery` with the exact address, or set `lat`/`lng` (right-click the
 * building in Google Maps -> click the coordinates to copy them).
 */
export const EVENT = {
  title: 'Christmas Eve Dinner',
  tagline: 'Join us for a cozy holiday gathering.',
  dateLabel: '24th December 2026',
  timeLabel: '3pm onwards',

  // exact start used by the countdown and calendar (Malaysia time, UTC+8)
  startISO: '2026-12-24T15:00:00+08:00',
  // the calendar entry needs an end time; "3pm onwards" has none, so assume this many hours
  durationHours: 6,
  building: 'SkyVogue Residence',

  // --- map settings ---
  mapQuery: 'SkyVogue Residence',
  lat: null as number | null,
  lng: null as number | null,

  // --- music ---
  // Paste a SoundCloud track or playlist URL to use it instead of the built-in
  // music, e.g. 'https://soundcloud.com/artist/track-name'. Leave '' for built-in.
  // The track must be public and have embedding/"Allow widget" enabled.
  soundcloudUrl: 'https://soundcloud.com/user-811313743/christmas-jazz-white-christmas-by-beegie-adair',

  // --- contact for parked guests (digits only, with country code, e.g. '60123456789') ---
  contactNumber: '',

  dressCode: [
    { name: 'Burgundy', color: '#6b1522' },
    { name: 'Forest green', color: '#2f3d24' },
    { name: 'Chocolate brown', color: '#5a3a20' },
  ],
};

const q = encodeURIComponent(EVENT.mapQuery);
const hasCoords = EVENT.lat !== null && EVENT.lng !== null;

export const LINKS = {
  googleMaps: hasCoords
    ? `https://www.google.com/maps/search/?api=1&query=${EVENT.lat},${EVENT.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${q}`,
  waze: hasCoords
    ? `https://waze.com/ul?ll=${EVENT.lat},${EVENT.lng}&navigate=yes`
    : `https://waze.com/ul?q=${q}&navigate=yes`,
  embed: hasCoords
    ? `https://maps.google.com/maps?q=${EVENT.lat},${EVENT.lng}&z=17&output=embed`
    : `https://maps.google.com/maps?q=${q}&z=16&output=embed`,
};

export const CONTACT = {
  whatsapp: EVENT.contactNumber ? `https://wa.me/${EVENT.contactNumber}?text=${encodeURIComponent('Hi! I have parked at level ')}` : '',
  sms: EVENT.contactNumber ? `sms:+${EVENT.contactNumber}?&body=${encodeURIComponent('Hi! I have parked at level ')}` : '',
};

const pad = (n: number) => String(n).padStart(2, '0');
const toCal = (d: Date) =>
  `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;

const START = new Date(EVENT.startISO);
const END = new Date(START.getTime() + EVENT.durationHours * 3600_000);
const DESC = 'Cozy holiday gathering. Dress code: burgundy, forest green, chocolate brown. Bring swimwear and a change of clothes. A guest QR code will be sent to you for entry.';

export const START_TIME = START.getTime();
export const END_TIME = END.getTime();

export const CALENDAR = {
  google:
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(EVENT.title)}` +
    `&dates=${toCal(START)}/${toCal(END)}` +
    `&details=${encodeURIComponent(DESC)}` +
    `&location=${encodeURIComponent(EVENT.building)}`,
  ics: () =>
    [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Christmas Eve Dinner//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:xmas-eve-dinner-${toCal(START)}@invite`,
      `DTSTAMP:${toCal(new Date())}`,
      `DTSTART:${toCal(START)}`,
      `DTEND:${toCal(END)}`,
      `SUMMARY:${EVENT.title}`,
      `LOCATION:${EVENT.building}`,
      `DESCRIPTION:${DESC}`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      'DESCRIPTION:Christmas Eve Dinner is tomorrow!',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n'),
};
