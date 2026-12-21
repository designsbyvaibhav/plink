// Runs inside a screen. Tells the versions panel how the screen looks, or plays the change from an older look to this one:
// what went is ringed and fades, the rest slides into place, then what's new fades in, ringed.
(() => {
const CSS = ['font', 'color', 'backgroundColor', 'borderRadius', 'textAlign', 'display', 'gap', 'gridTemplateColumns', 'alignItems', 'justifyContent', 'padding', 'boxShadow'];
const LOOK = ['color', 'backgroundColor', 'borderRadius', 'boxShadow'];
const root = () => document.querySelector('[data-screen]');

// A plain copy of the screen: boxes in the screen's own pixels, before it is scaled to fit
function describe(el, home = el.getBoundingClientRect(), z = home.width / el.offsetWidth) {
  const r = el.getBoundingClientRect(), all = getComputedStyle(el);
  const whole = el.matches('svg') || [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim());
  return {
    el, tag: el.tagName + '.' + (el.classList[0] ?? ''), text: el.textContent, inner: el.innerHTML, whole: whole || !el.children.length,
    html: (whole ? el : el.cloneNode(false)).outerHTML, size: parseFloat(all.fontSize), svg: el.matches('svg'),
    x: (r.left - home.left) / z, y: (r.top - home.top) / z, w: r.width / z, h: r.height / z,
    css: Object.fromEntries(CSS.map(k => [k, all[k]])),
    kids: whole ? [] : [...el.children].map(c => describe(c, home, z)),
  };
}
const plain = ({ el, ...d }) => ({ ...d, kids: d.kids.map(plain) });

function copy(d) {
  const t = document.createElement('template');
  t.innerHTML = d.html;
  const el = t.content.firstElementChild;
  Object.assign(el.style, d.css, { animation: 'none' });
  el.append(...d.kids.map(copy));
  return el;
}
function over(el, d, grow = 0) {
  Object.assign(el.style, { position: 'absolute', inset: 'auto', left: d.x - grow + 'px', top: d.y - grow + 'px', width: d.w + grow * 2 + 'px', height: d.h + grow * 2 + 'px', margin: 0, zIndex: 3, pointerEvents: 'none' });
  el.setAttribute('aria-hidden', 'true'); el.inert = true;
  root().append(el);
  return el;
}
const leave = (el, delay) => { el.animate([{ opacity: 1 }, { opacity: 0 }], { delay, duration: 150, fill: 'forwards' }).onfinish = () => el.remove(); };
function ring(d, from, until) {
  const el = over(document.createElement('div'), d, 5);
  Object.assign(el.style, { border: '3px solid var(--color-action)', borderRadius: '14px' });
  el.animate([{ opacity: 0 }, { opacity: 1 }], { delay: from, duration: 100, fill: 'backwards' });
  leave(el, until);
}
const gone = d => { leave(over(copy(d), d), 500); ring(d, 0, 500); };
const added = d => { d.el.animate([{ opacity: 0 }, { opacity: 1 }], { delay: 850, duration: 200, fill: 'backwards' }); ring(d, 850, 1550); };

const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const slide = { delay: 600, duration: 300, easing: 'ease-in-out', fill: 'backwards' };
// dx, dy: how far the parent already carries this one
// shortcut: boxes slide but don't stretch, animate their size too if a version ever resizes a card
function play(was, now, dx = 0, dy = 0, covered = false) {
  covered ||= now.el.inert; // behind a pop-up things only slide, with nothing ringed
  const x = was.x - now.x, y = was.y - now.y;
  if (now.whole && was.inner !== now.inner) {
    if (!covered) { gone(was); added(now); }
    if (!covered || !now.svg) return;
  }
  const k = now.svg ? was.w / now.w : now.whole ? was.size / now.size : 1;
  if (!calm && (Math.abs(x - dx) > .5 || Math.abs(y - dy) > .5 || Math.abs(k - 1) > .01)) {
    now.el.animate([{ transformOrigin: '0 0', transform: `translate(${x - dx}px, ${y - dy}px) scale(${k})` }, { transformOrigin: '0 0', transform: 'none' }], slide);
    // A sheet that was taller: fill the gap under it while it slides down
    if (y < -.5 && Math.abs(was.y + was.h - now.y - now.h) < 1) now.el.animate([{ boxShadow: `0 ${-y}px 0 ${now.css.backgroundColor}` }, { boxShadow: `0 ${-y}px 0 ${now.css.backgroundColor}` }], slide);
  }
  const look = LOOK.filter(p => was.css[p] !== now.css[p]);
  if (look.length) now.el.animate([Object.fromEntries(look.map(p => [p, was.css[p]])), Object.fromEntries(look.map(p => [p, now.css[p]]))], slide);
  // Colour is inherited, so only ring the parts that hold the words
  if (!covered && look.some(p => p !== 'color' || now.whole)) ring(now, 600, 1550);

  const left = [...was.kids], pairs = new Map();
  for (const same of [(a, b) => a.tag === b.tag && a.text === b.text, (a, b) => a.tag === b.tag])
    for (const kid of now.kids) {
      const i = pairs.has(kid) ? -1 : left.findIndex(old => same(old, kid));
      if (i >= 0) pairs.set(kid, left.splice(i, 1)[0]);
    }
  if (!covered) left.forEach(gone);
  now.kids.forEach(kid => pairs.has(kid) ? play(pairs.get(kid), kid, x, y, covered) : covered || added(kid));
}

addEventListener('message', async e => {
  if (e.source !== parent || parent === window) return;
  const { state, from } = e.data;
  await document.fonts.ready;
  if (state) {
    // An older version may not have this control yet: it stays as it is
    for (const [name, value] of Object.entries(state)) { const c = document.querySelector(`[name="${name}"][value="${value}"]`); if (c) c.checked = true; }
    document.querySelector('input').dispatchEvent(new Event('change', { bubbles: true }));
    document.getAnimations().forEach(a => { if (a.effect.getComputedTiming().endTime < Infinity) a.finish(); });
  }
  const now = describe(root());
  if (from) play(from, now);
  parent.postMessage(plain(now), '*');
});
})();
