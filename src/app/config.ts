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
