const glyphs = {
  upRight: '<path d="M5 19 19 5M5 5h14v14"/>',
  right: '<path d="M3 12h18m-8-8 8 8-8 8"/>',
  back: '<path d="M21 12H3m8 8-8-8 8-8"/>',
  down: '<path d="M12 3v18m-8-8 8 8 8-8"/>',
  up: '<path d="M12 21V3M4 11l8-8 8 8"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  expand: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  layers: '<path d="m1.5 7 10.5-5 10.5 5L12 12zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  data: '<ellipse cx="12" cy="5" rx="8.4" ry="3.3"/><path d="M3.6 5v14c0 4.4 16.8 4.4 16.8 0V5M3.6 12c0 4.4 16.8 4.4 16.8 0"/>',
  team: '<circle cx="12" cy="6" r="3.3"/><circle cx="4.5" cy="9" r="2.4"/><circle cx="19.5" cy="9" r="2.4"/><path d="M6.5 21v-4a5.5 5.5 0 0 1 11 0v4M1 20v-3a3.8 3.8 0 0 1 4.5-3.7M23 20v-3a3.8 3.8 0 0 0-4.5-3.7"/>',
  gear: '<path d="m9.6 1-.5 2.8-1.8.8L5 3 2.5 5.8l1.6 2.3-.9 1.8-2.2.4v3.6l2.5.5.8 1.9-1.5 2.2 2.7 2.7 2.3-1.6 1.8.8.5 2.6h3.8l.5-2.6 1.8-.8 2.3 1.6 2.7-2.7-1.5-2.2.8-1.9 2.5-.5v-3.7l-2.6-.5-.8-1.9 1.5-2.2L18.4 3l-2.2 1.5-1.8-.8-.5-2.7z"/><circle cx="12" cy="12" r="4"/>',
  strategy:
    '<rect x="2" y="3" width="20" height="14" rx="1.5"/><path d="M12 17v3m-4 2 4-2 4 2M6 13l4-4 3 2 5-5m-4 0h4v4"/>',
  grid: '<path d="M3 3h3v3H3zm7.5 0h3v3h-3zM18 3h3v3h-3zM3 10.5h3v3H3zm7.5 0h3v3h-3zm7.5 0h3v3h-3zM3 18h3v3H3zm7.5 0h3v3h-3zm7.5 0h3v3h-3z" fill="currentColor" stroke="none"/>',
}
export function icon(name, size = 20, width = 1.7) {
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[name]}</svg>`
}

export const mark = `<svg xmlns="http://www.w3.org/2000/svg" width="66" height="40" viewBox="0 0 66 40" fill="#71dcff" aria-hidden="true"><path d="M0 0h14v5H5v30h9v5H0zm66 0H52v5h9v30h-9v5h14z"/><path d="M9.5 9h7.8l6.9 14.2 6-11.6h5.6l6 11.6L48.7 9h7.8L45 31h-5.6L33 19.5 26.6 31H21z"/></svg>`
