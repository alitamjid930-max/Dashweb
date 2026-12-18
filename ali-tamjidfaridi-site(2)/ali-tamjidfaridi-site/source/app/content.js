// ============================================================
//  SEED CONTENT — the defaults the site starts with.
//  After the first save from the admin panel (/admin), your live
//  edits live in data/store.json and this file only acts as the
//  fallback when no saved store exists yet.
// ============================================================

export const profile = {
  // Your identity on the page
  name: "Ali Tamjidfaridi", // ← replace with your real name
  initials: "AT", // ← shown inside the monogram ring
  role: "MSc Student · Energy Systems", // ← your field / one-line title
  bio: "Collecting ideas from my master's journey and turning them into short essays. If something here resonates, say hi — I answer every message.",
};

// Connection channels. Set href to null and the tile shows a
// reminder toast; paste your real URL in and it goes live.
export const channels = [
  {
    id: "email",
    label: "Email",
    handle: "alitamjidfaridi@gmail.com", // your real address (click copies it)
    href: null, // email always copies to clipboard
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@_alitamjid", // your handle
    href: "https://instagram.com/_alitamjid",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: "+98 9302534640", // your number (wa.me link opens a chat)
    href: "https://wa.me/989302534640",
  },
];

// Essay previews — the "brief story" cards.
// Set url to your Medium / Substack / blog post and tapping
// the card opens it in a new tab.
export const essays = [
  {
    id: "essay-1",
    index: "01",
    tag: "Energy",
    title: "Fuel Cell Failures in a Photovoltaic Microgrid",
    hook: "Serving a Small Community: An FMEA–BWM Analysis of Causes and Inspection Priorities",
    minutes: 4,
    url: null, // ← your essay link
  },
  {
    id: "essay-2",
    index: "02",
    tag: "Cities",
    title: "Cities That Listen",
    hook: "On urban noise, design and the quiet corners where thinking happens.",
    minutes: 6,
    url: null, // ← your essay link
  },
  {
    id: "essay-3",
    index: "03",
    tag: "Habits",
    title: "A Semester of Slow Mornings",
    hook: "An experiment in attention: one term without a phone in my pocket.",
    minutes: 5,
    url: null, // ← your essay link
  },
  {
    id: "essay-4",
    index: "04",
    tag: "Writing",
    title: "Why I Write Like Nobody's Grading",
    hook: "Escaping the essay voice of academia and finding a voice of my own.",
    minutes: 3,
    url: null, // ← your essay link
  },
];
