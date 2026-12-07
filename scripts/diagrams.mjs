// Original vector marks distinguish the people, records, and operations in each diagram.
const marks = {
  phone: '<rect x="14" y="4" width="20" height="39" rx="5"/><path d="M20 8h8m-8 29h8m-10-17 4 4 8-9"/>',
  desk: '<rect x="3" y="7" width="42" height="27" rx="2"/><path d="M24 34v7m-10 1h20M8 14h13m-13 6h7m-7 6h7m9-6 4 4 7-8"/>',
  roster: '<rect x="7" y="7" width="34" height="36" rx="3"/><rect x="17" y="4" width="14" height="6" rx="2"/><path d="m13 18 2 2 4-5m4 3h10m-20 9 2 2 4-5m4 3h10m-20 8h20"/>',
  server: '<path d="m5 13 19-8 19 8-19 8-19-8Zm0 8 19 8 19-8M5 29l19 8 19-8"/><path d="M9 33v4l15 6 15-6v-4"/>',
  db: '<ellipse cx="24" cy="10" rx="16" ry="6"/><path d="M8 10v25c0 8 32 8 32 0V10M8 20c0 8 32 8 32 0M8 28c0 8 32 8 32 0"/>',
  archive: '<path d="M5 14h13l4 4h21l-4 22H8L5 14Zm3-3V7h17l4 4h10v4"/><path d="M20 29v-3a4 4 0 0 1 8 0v3m-10 0h12v7H18z"/>',
  form: '<path d="M9 4h22l8 8v32H9zM31 4v9h8"/><path d="M15 19h17m-17 7h11m-11 7h8"/>',
  reference: '<path d="M3 12h42v8a4 4 0 0 0 0 8v8H3v-8a4 4 0 0 0 0-8z"/><path d="M32 12v3m0 4v3m0 4v3m0 4v3m-17-17-2 11m8-11-2 11m-8-7h13m-14 4h13"/>',
  mail: '<path d="m4 17 20-12 20 12v22H4z"/><path d="m4 18 20 13 20-13m-40 20 14-12m26 12L30 26"/><path d="M14 22v-8h20v8m-16-4h11"/>',
  strip: '<path d="m14 3 24 4-7 37-24-4z"/><path d="m17 9 15 2-2 8-15-2zM14 22l15 2-2 8-15-2z"/>',
  qr: '<path d="M5 5h14v14H5zM29 5h14v14H29zM5 29h14v14H5z"/><path d="M10 10h4v4h-4zm24 0h4v4h-4zm-24 24h4v4h-4zm15-11v8h7v12m4-20v7h7m-5 8h5v6"/>',
  cup: '<path d="M5 17h28v10a12 12 0 0 1-12 12h-4A12 12 0 0 1 5 27zM33 18h4a6 6 0 0 1 0 12h-5M3 43h37m-27-31c-4-4 3-5 0-9m9 9c-4-4 3-5 0-9"/>',
  cloud: '<path d="M11 34a9 9 0 0 1-2-18 14 14 0 0 1 27-1 10 10 0 0 1 1 20H11z"/><path d="M24 29V17m-5 5 5-5 5 5"/>',
  timer: '<circle cx="24" cy="28" r="15"/><path d="M24 13V6m-6 0h12m5 9 4-4M24 28l6-7m-6 7v3"/>'
};
const symbols = {
  updream: [['phone', 'desk', 'roster'], ['server'], ['db', 'archive']],
  'updream-admin': [['roster'], ['server'], ['db']],
  naerim: [['cup'], ['cloud', 'timer']],
  gyeongju: [['form'], ['reference'], ['mail']],
  'stack-snapshot': [['strip'], ['qr'], ['phone']]
};

const icon = key => `<svg viewBox="0 0 48 48" width="48" height="48" focusable="false" aria-hidden="true" class="flow-icon"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${marks[key]}</g></svg>`;

function bus(from, to) {
  const branches = count => Array.from({length:count}, (_,i) => (i + .5) * 300 / count);
  const top = branches(from);
  const bottom = branches(to);
  const points = [...top,...bottom];
  const path = [
    ...top.map(x=>`M${x} 0V14`),
    `M${Math.min(...points)} 14H${Math.max(...points)}`,
    ...bottom.map(x=>`M${x} 14V28`)
  ].join(' ');
  return `<svg class="flow-wire" width="300" height="28" viewBox="0 0 300 28" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${path}" vector-effect="non-scaling-stroke"/></svg>`;
}

export function diagram(c, key, compact, escape) {
  const {title, stages} = c.diagrams[key];
  const rows = stages.map((stage, row) => {
    const nodes = stage.map(([name, details], col) =>
      `<div class="flow-node">${icon(symbols[key][row][col])}<div><strong>${escape(name)}</strong><span>${escape(details)}</span></div></div>`
    ).join('');
    const wire = row + 1 < stages.length && !compact ? bus(stage.length, stages[row+1].length) : '';
    return `<li class="flow-row"><div class="flow-stage nodes-${stage.length}">${nodes}</div>${wire}</li>`;
  }).join('');
  return `<figure class="flow-figure ${compact ? 'compact-flow' : 'system-plate'} flow-${key}"><figcaption>${escape(title)}</figcaption><ol class="flow-stages">${rows}</ol></figure>`;
}
