// All drawings. Grid 18 x 18, stroke 1.5, round caps and joins (set in build.mjs).
// name: ['Title and search words', shapes]
const p = d => `<path d="${d}"/>`;
const c = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
const r = (x, y, w, h, q) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}"/>`;
const dot = (x, y, q = 0.9) => `<circle cx="${x}" cy="${y}" r="${q}" fill="currentColor" stroke="none"/>`;

// Shared frames: define once, reuse everywhere.
const wide = r(2, 3.5, 14, 11, 2.5);
const folder = p('M2.75 6A2.25 2.25 0 0 1 5 3.75h1.9c.6 0 1.15.25 1.55.7l.75.8c.28.3.7.5 1.1.5H13A2.25 2.25 0 0 1 15.25 8v4A2.25 2.25 0 0 1 13 14.25H5A2.25 2.25 0 0 1 2.75 12Z');

export const groups = {
  Navigation: {
    menu: ['Menu', p('M3 5h12M3 9h7M3 13h10')],
    sidebar: ['Sidebar panel', wide + p('M5.5 6.75v4.5')],
    back: ['Back left chevron', p('M10.75 4.5 7.3 7.95a1.485 1.485 0 0 0 0 2.1l3.45 3.45')],
    forward: ['Forward right chevron', p('m7.25 4.5 3.45 3.45a1.485 1.485 0 0 1 0 2.1L7.25 13.5')],
    search: ['Search find', c(8, 8, 4.75) + p('m11.5 11.5 3.25 3.25')],
    more: ['More dots', dot(4, 9, 1.1) + dot(9, 9, 1.1) + dot(14, 9, 1.1)],
  },
  Content: {
    plus: ['Add new plus', p('M9 3.5v11M3.5 9h11')],
    folder: ['Folder project', folder],
    book: ['Book library', p('M9 5.25c-1.1-1.05-2.7-1.5-4.75-1.5a1.5 1.5 0 0 0-1.5 1.5v6.5a1.5 1.5 0 0 0 1.5 1.5c2.05 0 3.65.45 4.75 1.5 1.1-1.05 2.7-1.5 4.75-1.5a1.5 1.5 0 0 0 1.5-1.5v-6.5a1.5 1.5 0 0 0-1.5-1.5c-2.05 0-3.65.45-4.75 1.5Zm0 0v9.5')],
    plug: ['Plug plugin', p('M6.75 2.75v3m4.5-3v3m-6 0h7.5a1 1 0 0 1 1 1v1.5a4.75 4.75 0 0 1-9.5 0v-1.5a1 1 0 0 1 1-1ZM9 13v2.25')],
    chat: ['Chat message', p('M9 3.25c3.6 0 6.25 2.4 6.25 5.5s-2.65 5.5-6.25 5.5c-.8 0-1.55-.1-2.25-.35l-2.65.9a.6.6 0 0 1-.78-.74l.6-2.1c-.77-.91-1.17-2.01-1.17-3.21 0-3.1 2.65-5.5 6.25-5.5Z')],
    code: ['Code', p('M6 5.5 3.55 7.95a1.485 1.485 0 0 0 0 2.1L6 12.5m6-7 2.45 2.45a1.485 1.485 0 0 1 0 2.1L12 12.5m-1.9-8.25-2.2 9.5')],
  },
};
