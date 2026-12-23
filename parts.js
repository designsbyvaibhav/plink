// Plink: the jar, the coins and every part of the screens, drawn from rules.js and coloured by design-system.css.

const R = Rules, INK = 'var(--color-text)', LID_LINE = 162;
const esc = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

// ---- Example data: two weeks in ----
const HABITS = [
  { name: 'Cigarettes', amount: 15, daily: 10, past: [9, 8, 9, 8, 7, 8, 7, 8, 7, 7, 6, 8, 7, 6], now: { morning: 0, afternoon: 5, night: 9 } },
  { name: 'Chocolate', amount: 40, daily: 2, past: [2, 2, 1, 2, 1, 2, 1, 1, 2, 1, 1, 1, 1, 1], now: { morning: 0, afternoon: 1, night: 1 } },
  { name: 'Coke', amount: 40, others: [10, 15, 20], daily: 2, past: [2, 2, 2, 1, 2, 2, 1, 2, 1, 2, 1, 1, 2, 1], now: { morning: 0, afternoon: 0, night: 2 } },
];
// What the parts below draw. A page sets these, then calls phone() or any single part.
// firstDay: home straight after onboarding, set only by onboarding
// cashFor: the thing whose cash sheet is open, cashCounts: how many at each of its prices, not saved yet
let s, time, recap = false, toast = null, falling = 0, firstDay = false, cashFor = null, cashCounts = [];
function example(at, things) {
  // others: cheaper prices, so the cash sheet has several to pick from. Every past purchase is at the price bought most.
  const habits = HABITS.slice(0, things), state = R.start(habits.map(h => R.makeThing(h.name, [...(h.others ?? []).map(amount => ({ amount })), { amount: h.amount, daily: h.daily }])));
  const buy = key => state.things.forEach((t, i) => R.logItems(state, t, t.prices.map((_, j) => j === t.most[0].index ? key(habits[i]) : 0)));
  for (let d = 0; d < 14; d++) { if (d === 13) R.dropIn(state); buy(h => h.past[d]); state.today++; }
  if (at !== 'morning') R.dropIn(state);
  buy(h => h.now[at]);
  return state;
}

// ---- Coins and jar, as drawn on the canvas ----
const X0 = 14, X1 = 226, Y1 = 336, CORNER = 44;
const COINS = [
  ['var(--coin-1-edge)', 'var(--coin-1)', '<rect x="-8.5" y="-2.5" width="17" height="5" rx="2.5" fill="var(--coin-1-mark)"/>'],
  ['var(--coin-2-edge)', 'var(--coin-2)', '<rect x="-6" y="-6" width="12" height="12" rx="3" fill="var(--coin-2-mark)"/>'],
  ['var(--coin-3-edge)', 'var(--coin-3)', '<path d="M0-8.5C8.5 0 6.8 8.5 0 8.5C-6.8 8.5-8.5 0 0-8.5z" fill="var(--coin-3-mark)"/>'],
];
const coin = (k, x, y, r, turn = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(r / 17).toFixed(3)}) rotate(${turn})"><circle r="16.2" fill="${COINS[k][0]}"/><circle r="13.8" fill="${COINS[k][1]}"/>${COINS[k][2]}</g>`;
const keyCoin = (t, size) => `<svg class="coin" aria-hidden="true" viewBox="-17 -17 34 34" width="${size}" height="${size}">${coin(s.things.indexOf(t), 0, 0, 17)}</svg>`;
const turn = i => (i * 47) % 71 - 35;

// Drop coins one by one to the lowest spot. Null if the pile passes `top`.
function settle(widths, r0, top) {
  const out = [];
  for (const w of widths) {
    const r = r0 * w;
    let best = null;
    for (let x = X0 + r; x <= X1 - r; x += 1.5) {
      let y = Y1 - r;
      for (const [cx, side] of [[X0 + CORNER, x < X0 + CORNER], [X1 - CORNER, x > X1 - CORNER]])
        if (side && r < CORNER) y = Math.min(y, Y1 - CORNER + Math.sqrt(Math.max(0, (CORNER - r) ** 2 - (x - cx) ** 2)));
      for (const [a, b, q] of out) { const g = (r + q) ** 2 - (x - a) ** 2; if (g > 0) y = Math.min(y, b - Math.sqrt(g)); }
      if (!best || y > best[1] + .01) best = [x, y, r];
    }
    if (!best || best[1] - best[2] < top) return null;
    out.push(best);
  }
  return out;
}
// The biggest coins whose pile stays at the height the money has earned
function pile() {
  const coins = R.jarCoins(s);
  if (!coins.length) return [];
  const top = Y1 - R.jarFill(s) * (Y1 - LID_LINE), widths = coins.map(c => R.coinWidth(s, c));
  let r = Math.min(40, Math.sqrt((X1 - X0) * (Y1 - top) / Math.PI / widths.reduce((t, w) => t + w * w, 0))), spots;
  while (!(spots = settle(widths, r, top))) r -= .15;
  return spots.map(([x, y, q], i) => ({ x, y, r: q, k: s.things.indexOf(coins[i].thing) }));
}

function face(mood) {
  const line = `fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"`, smile = `<path d="M-8 15q8 7 16 0" ${line}/>`;
  const parts = {
    rest: `<path d="M-26 0q9 9 18 0M8 0q9 9 18 0" ${line}/>${smile}`,
    wait: `<g fill="${INK}"><circle cx="-13" cy="2" r="6.5"/><circle cx="21" cy="2" r="6.5"/></g><g fill="#fff"><circle cx="-10.5" cy="3" r="2"/><circle cx="23.5" cy="3" r="2"/></g>${smile}`,
    happy: `<path d="M-26 4q9-12 18 0M8 4q9-12 18 0" ${line}/><path d="M-11 11H11Q11 27 0 27Q-11 27-11 11z" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-6 23Q0 17 6 23Q0 27-6 23z" fill="var(--jar-tongue)"/>`,
  };
  return `<g transform="translate(120 102) scale(1.45)"><g fill="var(--jar-cheek)"><ellipse cx="-33" cy="13" rx="7" ry="5"/><ellipse cx="33" cy="13" rx="7" ry="5"/></g>${parts[mood]}</g>`;
}

// Yesterday's coins, stacked `wide` across on each side in `sides` (-1 left, 1 right)
function beside(p, sides, wide) {
  const r0 = p[0]?.r / R.coinWidth(s, R.jarCoins(s)[0]) || 14;
  return sides.map((side, n) => {
    const mine = R.waitingCoins(s).filter((_, i) => i % sides.length === n).sort((a, b) => b.value - a.value);
    let floor = 343, out = '';
    for (let i = 0; i < mine.length; i += wide) {
      const row = mine.slice(i, i + wide), rs = row.map(c => r0 * R.coinWidth(s, c));
      let x = 8 + (i / wide % 2) * r0 * .5;
      row.forEach((c, j) => { out += coin(s.things.indexOf(c.thing), side > 0 ? 236 + x + rs[j] : 4 - x - rs[j], floor - rs[j], rs[j], turn(i + j + 3)); x += rs[j] * 2; });
      floor -= Math.max(...rs) * 1.86;
    }
    return out;
  }).join('');
}

// The jar itself. `line` is the dotted one, `extra` is anything drawn beside it.
function jarArt(id, [x, y, w], { mood, label, lid = 'none', coins = '', line = true, extra = '' }) {
  const ribs = [52, 69, 86, 103, 120, 137, 154, 171, 188].map(n => `<rect x="${n}" y="16" width="5" height="27" rx="2.5" fill="var(--jar-lid-ridge)" opacity=".55"/>`).join('');
  return `<svg class="jar" role="img" aria-label="${label}" viewBox="0 0 240 352" width="${w}" height="${w * 352 / 240}" style="left:${x}px; top:${y}px">
<defs><linearGradient id="g${id}" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9DC" stop-opacity=".7"/></linearGradient><linearGradient id="l${id}" x2="0" y2="1"><stop stop-color="var(--jar-lid-top)"/><stop offset="1" stop-color="var(--jar-lid-bottom)"/></linearGradient></defs>
<ellipse cx="120" cy="343" rx="102" ry="7" fill="var(--jar-outline)" opacity=".22"/>
<rect x="10" y="50" width="220" height="290" rx="48" fill="url(#g${id})"/>${line ? `<path d="M20 ${LID_LINE}H220" stroke="var(--jar-outline)" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"/>` : ''}${coins}
<rect x="10" y="50" width="220" height="290" rx="48" fill="none" stroke="#fff" stroke-width="7"/><rect x="7" y="47" width="226" height="296" rx="51" fill="none" stroke="var(--jar-outline)" stroke-width="3"/>
<path d="M27 92V140" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
<g class="lid" style="transform-origin:120px 30px; transform:${lid}"><rect x="36" y="8" width="168" height="43" rx="13" fill="url(#l${id})"/>${ribs}<rect x="46" y="12" width="148" height="4" rx="2" fill="var(--jar-lid-shine)" opacity=".8"/></g>
${extra}${face(mood)}</svg>`;
}

function jar(id, p, place, sides, wide) {
  const waiting = R.waitingCoins(s).length > 0, full = R.jarFull(s);
  const mood = falling || full ? 'happy' : waiting ? 'wait' : 'rest';
  const lid = falling ? 'translate(-70px,-16px) rotate(-20deg)' : full ? 'translateY(-30px) rotate(5deg)' : 'none';
  const still = p.length - falling;
  const coins = p.map((c, i) => {
    const g = coin(c.k, c.x, c.y, c.r, turn(i)), wait = (i - still) * .09 + .25;
    return i < still ? g : `<g class="fall" style="--from:${-c.y - 70}px; animation-delay:${wait}s,${wait + .62}s">${g}</g>`;
  }).join('');
  const label = `Plink, your savings jar, ${R.rupees(R.jarAmount(s))} of ${R.rupees(s.jar.size)}${waiting && !inHand() ? ', looking at the coins beside it' : ''}`;
  return jarArt(id, place, { mood, label, lid, coins, extra: waiting && !inHand() ? beside(p, sides, wide) : '' });
}

// ---- Shared pieces ----
const cloud = (x, y, n) => `<g transform="translate(${x} ${y}) scale(${n})" fill="var(--color-cloud)" opacity="${time === 'night' ? .16 : .8}"><path d="M21 52A11 11 0 0 1 12 31A22 22 0 0 1 34 9A30 30 0 0 1 90 13A20 20 0 0 1 106 52z"/></g>`;
const stars = () => time === 'night' ? `<g fill="var(--color-star)" transform="scale(1.1)">${[[52, 92, 2.5], [112, 60, 2], [286, 74, 2.5], [338, 150, 2], [40, 210, 2], [352, 236, 2.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>` : '';
const scene = inner => `<svg class="scene" aria-hidden="true" viewBox="0 0 430 932" width="430" height="932">${inner}</svg>`;
// "Your usual is 7.", "2 over your usual." and so on, in the same words as the nudge
const against = t => !R.count(s, t) ? `Your usual is ${R.usual(s, t)}.` : R.nudge(s, t).split('. ')[1].replace(/\.?$/, '.');
const had = t => R.count(s, t);
const priceNow = t => R.mostPrice(t, s.today);
// The coin says which thing; with several prices it opens the cash sheet
const cash = t => `<button class="pill" data-cash="${s.things.indexOf(t)}" aria-label="Paid in cash: ${esc(t.name)}">${keyCoin(t, 24)}</button>`;
const dropButton = () => R.waitingCoins(s).length ? `<button class="drop" data-drop>Drop in <span>${yesterday()}</span></button>` : '';
const yesterday = () => R.rupees(R.waitingCoins(s).reduce((n, c) => n + c.value, 0));
// Money already in. Yesterday's waits for the drop, so the number climbs as the coins land.
const saved = () => R.savedSoFar(s) - R.waitingCoins(s).reduce((n, c) => n + c.value, 0);
const hero = () => `<p class="big" data-saved>${R.rupees(saved())}</p>`;
// Beside "saved so far": only the first day's line. The month's spend was taken out on 21 December 2026.
const spent = () => firstDay ? '<p class="small soft">Coins you save today arrive tomorrow morning.</p>' : '';
const cashRow = () => `<span class="small soft">Paid in cash?</span>${s.things.map(cash).join('')}`;

// The screen's own size. app.html changes it to fit the phone it is opened on.
const SCREEN = { w: 430, h: 932 };

// ---- Home ----
// Dark strokes are today. Pale ones run on to the usual. Fives are crossed, as on paper.
function tally(t, h) {
  const n = had(t), all = Math.max(n, R.usual(s, t)), gap = h * .28;
  let x = 4, out = '';
  for (let i = 0; i < all; i++) {
    const c = i < n ? INK : 'var(--color-mark-left)', last = i % 5 === 4;
    out += last ? `<path d="M${x - gap * 4.5} ${h * .74}L${x - gap * .4} ${h * .26}" stroke="${c}"/>` : `<path d="M${x + (i % 3 - 1)} 4L${x - (i % 2)} ${h - 4}" stroke="${c}"/>`;
    x += last ? gap * .7 : gap;
  }
  // shortcut: one line of marks shrinks past about 15 a day, wrap onto more lines if that gets hard to read
  return `<svg aria-hidden="true" viewBox="0 0 ${x} ${h}" width="${x}" height="${h}" style="max-width:100%" fill="none" stroke-width="${h * .1}" stroke-linecap="round">${out}</svg>`;
}
const counts = () => `<div class="lines">${s.things.map(t => `<button class="count line" data-later="Today’s list">${keyCoin(t, 28)}<p class="mid">${had(t)}</p><div><p class="small" style="font-weight:700">${esc(t.name)}<span class="soft" style="font-weight:500"> · ${against(t)}</span></p>${tally(t, s.things.length === 1 ? 32 : 18)}</div></button>`).join('')}</div>`;
// With one thing, yesterday's coins are in the recap, not beside the jar
const inHand = () => recap && s.things.length === 1;
// The jar stands 5 above the sheet, as big as fits: [jar width, sheet height]
const SIZES = { one: { recap: [350, 340], waiting: [326, 400], resting: [382, 340] }, more: { recap: [318, 390], waiting: [291, 457], resting: [328, 418] } };
function home(p) {
  const waiting = R.waitingCoins(s).length > 0;
  const [most, h] = SIZES[s.things.length === 1 ? 'one' : 'more'][recap ? 'recap' : waiting ? 'waiting' : 'resting'];
  const w = Math.min(most, (SCREEN.h - 45 - h) * 240 / 343); // smaller on a short screen
  return scene(`${stars()}${cloud(-40, 70, 1)}${cloud(352, 120, 1)}${cloud(-58, 300, .9)}`)
    + jar('j', p, [waiting && !inHand() ? 8 : (SCREEN.w - w) / 2, SCREEN.h - 5 - h - w * 343 / 240, w], [1], 2)
    + `<div class="sheet" style="height:${h}px"><div>${hero()}<div class="split"><p class="title">saved so far</p>${spent()}</div></div>${dropButton()}<div><p class="small soft eyebrow">Today</p>${counts()}</div><div class="cash">${cashRow()}</div></div>`;
}

// ---- Yesterday's recap ----
// As big as fits: one row for a few, up to three or so for 30
function bigCoins() {
  const coins = R.waitingCoins(s), n = coins.length;
  let size = 76;
  while (Math.ceil(n / Math.floor(382 / (size + 8))) * (size + 8) - 8 > 92) size--;
  return `<div class="held">${coins.map(c => `<span>${keyCoin(c.thing, size * Math.min(1, R.coinWidth(s, c)))}</span>`).join('')}</div>`;
}
// With two or three things: what each one's coins came to
const savedCard = () => `<div class="lines">${s.things.map(t => {
  const coins = R.waitingCoins(s).filter(c => c.thing === t), n = coins.length;
  return `<div class="line saved">${keyCoin(t, 28)}<p class="title" role="img" aria-label="${n} ${n === 1 ? 'coin' : 'coins'}">× ${n}</p><p style="font-weight:700">${esc(t.name)}</p><p class="title">${R.rupees(coins.reduce((sum, c) => sum + c.value, 0))}</p></div>`;
}).join('')}</div>`;
function recapSheet() {
  const h = SIZES[s.things.length === 1 ? 'one' : 'more'].recap[1]; // covers the sheet behind
  return `<div class="recap" role="dialog" aria-modal="true" aria-labelledby="recap"><div class="sheet" style="min-height:${h}px"><div id="recap"><p class="title">Yesterday you saved</p><p class="big">${yesterday()}</p></div>${inHand() ? bigCoins() : savedCard()}<button class="drop" data-drop>Drop them in</button></div></div>`;
}

// ---- Screen ----
// ---- Paying cash ----
// Each tap on a price adds one; nothing is saved until Add
const CLOSE = `<svg viewBox="0 0 20 20" width="18" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>`;
const cashChips = () => s.things[cashFor].prices.map((p, i) => {
  const n = cashCounts[i], a = R.rupees(R.priceOn(p, s.today));
  return n ? `<span class="pill counted"><button data-count="${i}" aria-label="${a}, ${n} so far. Add one">${a} × ${n}</button><button data-less="${i}" aria-label="One less at ${a}">−</button></span>`
    : `<button class="pill" data-count="${i}">${a}</button>`;
}).join('');
// The button says what it will log: "Add ₹30"
const cashLabel = () => { const t = s.things[cashFor], sum = t.prices.reduce((a, p, i) => a + R.priceOn(p, s.today) * cashCounts[i], 0); return sum ? `Add ${R.rupees(sum)}` : 'Add'; };
// Counting redraws only the chips, so the sheet stays up instead of rising again. The tapped chip pops.
function recount(i) {
  const chips = document.querySelector('.chips');
  chips.innerHTML = cashChips();
  const add = document.querySelector('[data-update]');
  add.disabled = !cashCounts.some(n => n);
  add.textContent = cashLabel();
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
    chips.children[i].animate([{ scale: .9, opacity: .6 }, { scale: 1.08, offset: .55 }, { scale: 1, opacity: 1 }], { duration: 260, easing: 'ease-out' });
  return 'kept';
}
function cashSheet() {
  const t = s.things[cashFor], chips = cashChips();
  return `<div class="recap" role="dialog" aria-modal="true" aria-labelledby="cash"><div class="sheet"><button class="more" data-close aria-label="Close">${CLOSE}</button><div><p class="paid">${keyCoin(t, 24)}${esc(t.name)}</p><h2 class="title" id="cash">How much did you pay in cash?</h2></div><div class="chips">${chips}</div><button class="drop" data-update ${cashCounts.some(n => n) ? '' : 'disabled'}>${cashLabel()}</button></div></div>`;
}
// A click on home. Returns false if it isn't about cash, 'kept' if the sheet changed itself, true to redraw, or { text, ids } to redraw with a nudge.
function cashTap(e) {
  const b = e.target.closest('button'), d = b?.dataset ?? {};
  if (cashFor !== null && (!b && e.target.matches('.recap') || 'close' in d)) { cashFor = null; return true; }
  if (d.cash) {
    const t = s.things[d.cash];
    if (t.prices.length === 1) { const ids = R.logItems(s, t, [1]); return { text: R.nudge(s, t), ids }; }
    cashFor = +d.cash; cashCounts = t.prices.map(() => 0);
    return true;
  }
  if (d.count) { cashCounts[d.count]++; return recount(+d.count); }
  if (d.less) { cashCounts[d.less]--; return recount(+d.less); }
  if ('update' in d) { const t = s.things[cashFor], ids = R.logItems(s, t, cashCounts); cashFor = null; return { text: R.nudge(s, t), ids }; }
  return false;
}
// After a redraw: keep focus in the sheet, or back on the coin once it closes
function cashFocus(was, b) {
  const find = sel => document.querySelector(sel), d = b?.dataset ?? {}, coin = was ?? d.cash;
  const el = cashFor === null ? coin !== undefined && coin !== null && find(`[data-cash="${coin}"]`)
    : d.less && find(`[data-less="${d.less}"]`) || find(`[data-count="${d.less ?? d.count ?? 0}"]`);
  el?.focus({ preventScroll: true });
}

const message = () => `<div class="toast" role="status"><p>${esc(toast.text)}</p>${toast.ids ? '<button class="pill" data-undo>Undo</button>' : ''}</div>`;
const moreButton = () => `<button class="more" aria-label="Change things" data-later="Changing things"><svg viewBox="0 0 24 6" width="22" fill="${INK}" aria-hidden="true"><circle cx="4" cy="3" r="2.6"/><circle cx="12" cy="3" r="2.6"/><circle cx="20" cy="3" r="2.6"/></svg></button>`;
const CLOCK = { morning: '8:10', afternoon: '3:40', night: '9:25' };
function phone() {
  const waiting = R.waitingCoins(s).length ? 'waiting' : '';
  return `<div class="phone ${waiting}" ${recap || cashFor !== null ? 'inert' : ''} data-time="${time}">${home(pile())}<span class="clock">${CLOCK[time]}</span>${moreButton()}${toast ? message() : ''}</div>${recap ? recapSheet() : ''}${cashFor !== null ? cashSheet() : ''}`;
}
