// Brand mark — a round badge: a tall pine, a low amber sun,
// and three stepping stones across a creek (the "ford").
/** Logo mark SVG. `id` must be unique per page instance. */
export function markSvg(id = 'lf', cls = 'brand__mark') {
  return `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#29412F"/><stop offset="1" stop-color="#17271E"/></linearGradient><clipPath id="${id}c"><circle cx="24" cy="24" r="21"/></clipPath></defs><circle cx="24" cy="24" r="21" fill="url(#${id})"/><g clip-path="url(#${id}c)"><circle cx="34" cy="25" r="5.2" fill="#D9982B"/><path d="M22.5 37V20" stroke="#B98B5A" stroke-width="2" stroke-linecap="round"/><g fill="#A9C7A0"><path d="M22.5 7 17.6 15h2.6l-4 6h3l-4.2 6.2h15l-4.2-6.2h3l-4-6h2.6Z"/></g><path d="M22.5 7 27.4 15h-2.6l4 6h-3l4.2 6.2h-7.5Z" fill="#7FA383"/><path d="M3 35.6q4-1.6 8 0t8 0 8 0 8 0 8 0 8 0V48H3Z" fill="#2F6B45"/><path d="M3 40.8q4-1.4 8 0t8 0 8 0 8 0 8 0 8 0" stroke="#A9C7A0" stroke-width="1" fill="none" opacity=".6"/><g fill="#E4DCCB"><ellipse cx="14" cy="37.4" rx="3.4" ry="1.7"/><ellipse cx="23.5" cy="38.4" rx="3.4" ry="1.7"/><ellipse cx="33" cy="37.4" rx="3.4" ry="1.7"/></g></g><circle cx="24" cy="24" r="21" fill="none" stroke="#D9982B" stroke-width="1.4"/></svg>`;
}

export const markFile = () =>
  markSvg('g', 'mark').replace('<svg class="mark"', '<svg xmlns="http://www.w3.org/2000/svg"').replace(' aria-hidden="true" focusable="false"', '');
