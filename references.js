// VFX Vault reference list.
// Each entry is one reference. These 12 are SAMPLES: replace them with real ones.
//  url      : where the effect can be seen (opens in a new tab)
//  embed    : optional. Only YouTube (https://www.youtube-nocookie.com/embed/VIDEOID) or Vimeo (https://player.vimeo.com/video/ID) embed links are used.
//             The reference page shows this video, starting at "start".
//  start,end: optional, in seconds. Hovering the thumbnail loops just this short clip (at most 15 seconds) with no sound.
//             A hover preview needs BOTH start and end, and works for YouTube only. Without them there is no hover video.
//  thumb    : optional https image address. Leave blank to use the coloured placeholder in "look".
//  status   : "verified", "review" (shows a warning badge) or "broken" (hidden from the site)
window.SITE={reportUrl:""}; // optional: a link where visitors can report a broken link
window.REFERENCES=[
 {
  "id": "sample-1",
  "title": "Stylised fire burst",
  "type": "Game",
  "mediaTitle": "[Title]",
  "year": "199999",
  "studio": "ABCD",
  "tags": [
   "Fire",
   "Stylised"
  ],
  "url": "https://www.youtube-nocookie.com/embed/ptynDz-OLvI",
  "embed": "https://www.youtube-nocookie.com/embed/ptynDz-OLvI",
  "start": 83,
  "end": 91,
  "look": "radial-gradient(circle at 50% 85%,#ffb02e,#c2410c 35%,#1a0a04 75%)",
  "h": 260,
  "status": "verified",
  "lastChecked": "2026-11-30"
 },
];
