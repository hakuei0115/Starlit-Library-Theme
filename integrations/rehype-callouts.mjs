// @ts-check
/**
 * Turns GitHub-style alerts into callout boxes:
 *
 *   > [!NOTE]
 *   > Text of the note.
 *
 * Types: NOTE, TIP, IMPORTANT, WARNING, CAUTION. Text after the marker on the same line
 * replaces the default title (`> [!TIP] Faster builds`). Anything else stays a normal
 * blockquote, and the source file still reads as a plain quote on GitHub or in an editor.
 *
 * The box is a `div role="note"` with an icon and a visible title, so the type never
 * depends on colour alone. Styles are in src/styles/global.css (`.callout`).
 */

/** @type {Record<string, [string, Record<string, any>][]>} */
const ICONS = {
  note: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'M12 16v-4M12 8h.01' }]],
  tip: [['path', { d: 'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12c.6.6 1 1.5 1 2.5h6c0-1 .4-1.9 1-2.5A7 7 0 0 0 12 2z' }]],
  important: [
    ['path', { d: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' }],
    ['path', { d: 'M12 7v4M12 14h.01' }],
  ],
  warning: [
    ['path', { d: 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z' }],
    ['path', { d: 'M12 9v4M12 17h.01' }],
  ],
  caution: [
    ['path', { d: 'M7.86 2h8.28L22 7.86v8.28L16.14 22H7.86L2 16.14V7.86L7.86 2z' }],
    ['path', { d: 'm15 9-6 6M9 9l6 6' }],
  ],
};

const MARKER = /^\[!(note|tip|important|warning|caution)\][ \t]*/i;

/** @param {string} tag @param {Record<string, any>} properties @param {any[]} [children] */
const el = (tag, properties, children = []) => ({ type: 'element', tagName: tag, properties, children });

/** @param {string} type */
const icon = (type) =>
  el(
    'svg',
    {
      className: ['callout-icon'],
      width: 18,
      height: 18,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      ariaHidden: 'true',
      focusable: 'false',
    },
    ICONS[type].map(([tag, props]) => el(tag, props)),
  );

/**
 * @param {{ labels?: Record<string, string> }} [options]
 *   `labels` are the default titles; the English type name is used for any that are missing.
 */
export default function rehypeCallouts(options = {}) {
  const labels = options.labels ?? {};

  /** @param {any} node */
  const visit = (node) => {
    if (!node.children) return;
    node.children.forEach((/** @type {any} */ child, /** @type {number} */ index) => {
      visit(child);
      if (child.type === 'element' && child.tagName === 'blockquote') {
        const callout = convert(child);
        if (callout) node.children[index] = callout;
      }
    });
  };

  /** @param {any} quote */
  const convert = (quote) => {
    const first = quote.children.find((/** @type {any} */ c) => c.type === 'element');
    if (!first || first.tagName !== 'p') return null;
    const lead = first.children[0];
    if (!lead || lead.type !== 'text') return null;
    const match = MARKER.exec(lead.value);
    if (!match) return null;

    const type = match[1].toLowerCase();
    let rest = lead.value.slice(match[0].length);

    // Text on the marker's line is a custom title; the body starts on the next line.
    let title = '';
    const newline = rest.indexOf('\n');
    if (newline === -1) {
      title = rest.trim();
      rest = '';
    } else {
      title = rest.slice(0, newline).trim();
      rest = rest.slice(newline + 1);
    }
    // A custom title is only plain text; inline markup after the marker belongs to the body.
    if (newline === -1 && first.children.length > 1) {
      title = '';
      rest = lead.value.slice(match[0].length);
    }

    if (rest) lead.value = rest;
    else first.children.shift();
    // A hard line break right after the marker (two trailing spaces) is not content.
    while (first.children[0]?.type === 'element' && first.children[0].tagName === 'br') first.children.shift();
    if (first.children[0]?.type === 'text' && /^\s*$/.test(first.children[0].value)) first.children.shift();
    const body = quote.children.filter((/** @type {any} */ c) => !(c === first && first.children.length === 0));

    const fallback = type.charAt(0).toUpperCase() + type.slice(1);
    return el('div', { className: ['callout', `callout-${type}`], role: 'note' }, [
      el('p', { className: ['callout-title'] }, [icon(type), el('span', {}, [{ type: 'text', value: title || labels[type] || fallback }])]),
      el('div', { className: ['callout-content'] }, body),
    ]);
  };

  return (/** @type {any} */ tree) => visit(tree);
}
