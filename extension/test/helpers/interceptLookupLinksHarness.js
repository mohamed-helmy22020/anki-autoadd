import { interceptLookupLinks } from '../../lib/interceptLookupLinks.js';

export function linkAnchor(text, href, className = '', download = false) {
  const anchor = {
    tagName: 'A',
    classList: { contains: (name) => name === className },
    textContent: text,
    hasAttribute: (name) => name === 'download' && download,
    getAttribute: (name) => (name === 'href' ? href : null),
    getBoundingClientRect: () => ({ left: 10, top: 20 }),
  };
  anchor.closest = (selector) => (selector === 'a[href]' ? anchor : null);
  return anchor;
}

export function playerAnchor(text, href = `http://localhost:3000/sentence/${encodeURIComponent(text)}`, download = false) {
  return linkAnchor(text, href, 'vpe-word', download);
}

export function setup(anchor, overrides = {}) {
  let listener;
  globalThis.document = {
    addEventListener: (type, fn) => { if (type === 'click') listener = fn; },
  };
  globalThis.location = { href: 'https://example.com/page' };

  const opened = [];
  interceptLookupLinks({ onOpen: (text, rect) => opened.push({ text, rect }) });
  const event = {
    target: anchor,
    button: overrides.button ?? 0,
    defaultPrevented: overrides.defaultPrevented ?? false,
    metaKey: overrides.metaKey ?? false,
    ctrlKey: overrides.ctrlKey ?? false,
    shiftKey: overrides.shiftKey ?? false,
    altKey: overrides.altKey ?? false,
    preventDefault() { this.defaultPrevented = true; },
    stopImmediatePropagation() { this.stopped = true; },
  };
  return { event, opened, getListener: () => listener };
}

export function cleanup() {
  delete globalThis.document;
  delete globalThis.location;
}
