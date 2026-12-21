// Plink: the sums and payment rules from design.md and gamification.md. No screens in here.
// Days are whole numbers: 0 is the day of setup. Money is in whole rupees.
// shortcut: day 0 counts as a full day, a real app should skip a part day so it doesn't look like a saving.

const Rules = (() => {
const MONTH = 30, YEAR = 365, MAX_THINGS = 3, MAX_PRICES = 4;
const sum = (list, f) => list.reduce((t, x) => t + f(x), 0);
const rupees = n => '₹' + n.toLocaleString('en-IN');
// Jar sizes: to the nearest 10 under 1,000, then to the nearest `step`
const jarSize = (n, step) => { const r = n < 1000 ? 10 : step; return Math.max(10, Math.round(n / r) * r); };

// ---- Setup ----

const whole = n => Number.isSafeInteger(n) && n > 0;
// prices: 1 to 4 different ones, such as [{ amount: 10 }, { amount: 20, daily: 2 }].
// The one bought most carries the daily number: how many a day, at any price.
function makeThing(name, prices, day = 0) {
  if (!name.trim()) throw new RangeError('A thing needs a name');
  if (prices.length < 1 || prices.length > MAX_PRICES) throw new RangeError('A thing has 1 to 4 prices');
  if (!prices.every(p => whole(p.amount))) throw new RangeError('Prices must be whole and above 0');
  if (new Set(prices.map(p => p.amount)).size < prices.length) throw new RangeError('The prices must differ');
  const most = prices.filter(p => p.daily !== undefined);
  if (most.length !== 1 || !whole(most[0].daily)) throw new RangeError('One price has the daily number, whole and above 0');
  return { name: name.trim(), from: day, until: Infinity, daily: most[0].daily,
    most: [{ from: day, index: prices.indexOf(most[0]) }],
    prices: prices.map(p => ({ history: [{ from: day, amount: p.amount }] })) };
}

function start(things) {
  if (things.length < 1 || things.length > MAX_THINGS) throw new RangeError('Watch 1 to 3 things');
  const state = { today: 0, things, log: [], shops: {}, nextId: 1, shelf: [] };
  // About a quarter of the old monthly spend
  state.jar = { size: jarSize(oldSpend(state, 0) * MONTH / 4, 100), from: 0, droppedTo: -1 };
  return state;
}

function addThing(state, thing) {
  if (active(state).length >= MAX_THINGS) throw new RangeError('Watch 1 to 3 things');
  state.things.push(thing);
}
// Its past days, and so its coins, stay
const removeThing = (state, thing) => { thing.until = state.today; };

// A new "bought most" counts from today, like a price change
const changeMost = (state, thing, index) => {
  if (!thing.prices[index]) throw new RangeError('No such price');
  thing.most = [...thing.most.filter(m => m.from < state.today), { from: state.today, index }];
};
const changePrice = (state, price, amount) => {
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new RangeError('Price must be whole and above 0');
  price.history = [...price.history.filter(h => h.from < state.today), { from: state.today, amount }];
};

// ---- What one day looked like ----

const active = (state, day = state.today) => state.things.filter(t => t.from <= day && day < t.until);
const priceOn = (price, day) => (price.history.findLast(h => h.from <= day) ?? price.history[0]).amount;
const mostPrice = (thing, day) => priceOn(thing.prices[(thing.most.findLast(m => m.from <= day) ?? thing.most[0]).index], day);
const startCount = thing => thing.daily;
const startSpend = (thing, day) => thing.daily * mostPrice(thing, day);
// What a month at `daily` a day saves. At 1 a day: skipping it one day a week.
const lessSaves = (thing, daily) => Math.round(thing.daily > 1 ? (thing.daily - daily) * mostPrice(thing, 0) * MONTH : mostPrice(thing, 0) * MONTH / 7);
const oldSpend = (state, day) => sum(active(state, day), t => startSpend(t, day));

const bought = (state, thing, day = state.today) => state.log.filter(x => x.thing === thing && x.day === day);
const count = (state, thing, day) => bought(state, thing, day).length;
const spent = (state, thing, day) => sum(bought(state, thing, day), x => x.amount);

// Average of the 7 days before `day`. Days before the thing was added use the starting point.
function usual(state, thing, day = state.today) {
  let total = 0;
  for (let d = day - 7; d < day; d++) total += d < thing.from ? startCount(thing) : count(state, thing, d);
  return Math.min(startCount(thing), Math.round(total / 7));
}

// Both include the first and last day
function between(state, first, last) {
  let old = 0, now = 0;
  for (let d = first; d <= last; d++) for (const t of active(state, d)) { old += startSpend(t, d); now += spent(state, t, d); }
  return { old, now };
}
const spentThisMonth = state => between(state, state.today - state.today % MONTH, state.today).now;

// ---- Savings and the jar ----

// What goes in for each finished day. A day over the old habit puts in nothing, and comes off the next ones.
function drops(state) {
  const out = [];
  let owed = 0;
  for (let d = 0; d < state.today; d++) {
    const { old, now } = between(state, d, d), net = old - now - owed;
    owed = Math.max(0, -net);
    out.push(Math.max(0, net));
  }
  return out;
}
const savedSoFar = state => sum(drops(state), x => x);

// One coin for each one not bought, always, worth up to the price bought most.
// Saving left over from buying cheaper goes in as extra coins, each worth at most that price.
// shortcut: a jar holds up to 100 coins, past that it should break into a bigger one. Add that with the new jar's design (gamification.md).
// If part of the saving was used up, the last coin is smaller.
function coinsFor(state, first, last) {
  const amounts = drops(state), coins = [];
  for (let d = first; d <= last; d++) {
    let left = amounts[d];
    const given = new Map(), give = (thing, value) => { coins.push({ thing, value }); left -= value; given.set(thing, (given.get(thing) ?? 0) + value); };
    for (const t of active(state, d))
      for (let n = count(state, t, d); n < t.daily && left > 0; n++) give(t, Math.min(left, mostPrice(t, d)));
    for (const t of active(state, d))
      for (let extra = startSpend(t, d) - spent(state, t, d) - (given.get(t) ?? 0); extra > 0 && left > 0;) {
        const value = Math.min(left, extra, mostPrice(t, d));
        give(t, value);
        extra -= value;
      }
  }
  return coins;
}
const jarCoins = state => coinsFor(state, state.jar.from, state.jar.droppedTo);
const waitingCoins = state => coinsFor(state, state.jar.droppedTo + 1, state.today - 1);
const jarAmount = state => sum(jarCoins(state), c => c.value);
// How high the pile reaches: 0 is empty, 1 is the dotted line
const jarFill = state => Math.min(1, jarAmount(state) / state.jar.size);
// How wide to draw a coin next to the cheapest full one: dearer is wider, up to twice, and a part coin is narrower
function coinWidth(state, coin) {
  const cheapest = Math.min(...state.things.flatMap(t => t.prices.map(p => priceOn(p, state.today))));
  return Math.min(2, Math.max(0.6, Math.sqrt(coin.value / cheapest)));
}
const jarFull = state => jarAmount(state) >= state.jar.size;
const dropIn = state => { state.jar.droppedTo = state.today - 1; };

// What they now save in a month at their usual, and never smaller than the last jar
function nextJarSize(state) {
  const day = sum(active(state), t => (startCount(t) - usual(state, t)) * startSpend(t, state.today) / startCount(t));
  return Math.max(state.jar.size, jarSize(day * MONTH, 50));
}
function startNextJar(state) {
  if (!jarFull(state)) throw new Error('The jar is not full yet');
  state.shelf.push({ size: state.jar.size, amount: jarAmount(state) });
  state.jar = { size: nextJarSize(state), from: state.jar.droppedTo + 1, droppedTo: state.jar.droppedTo };
}

// ---- Logging ----

// counts: how many at each price, such as [2] or [1, 1]. Returns the ids, for "Not this" and "Undo".
function logItems(state, thing, counts, { shop = null, day = state.today, time = null } = {}) {
  const ids = [];
  counts.forEach((n, i) => {
    for (let k = 0; k < n; k++) {
      state.log.push({ id: state.nextId, thing, price: i, amount: priceOn(thing.prices[i], day), day, shop, time });
      ids.push(state.nextId++);
    }
  });
  return ids;
}
const notThis = (state, ids) => { state.log = state.log.filter(x => !ids.includes(x.id)); };

function nudge(state, thing) {
  const n = count(state, thing), u = usual(state, thing);
  const name = active(state).length > 1 ? thing.name + ': ' : '';
  const end = n > u ? `${n - u} over your usual.` : n === u ? 'That’s your usual.' : n === u - 1 ? 'One more is your usual.' : `Your usual is ${u}.`;
  return `${name}${n} today, ${rupees(spent(state, thing))}. ${end}`;
}

// ---- Recognising a payment ----

const shopOf = (state, shop) => Object.hasOwn(state.shops, shop) ? state.shops[shop] : { things: [], no: [], oddNo: [] };
const items = r => sum(r.counts, n => n);

// Ways an amount could be made from a thing's prices: 75 is 5 small or 3 big. An amount that is one of the prices is
// one item. Otherwise the 3 ways with the fewest items, up to 100, fewest of the dearest first: [5, 0] before [0, 3].
function readings(state, thing, amount) {
  const prices = thing.prices.map(p => priceOn(p, state.today)), one = prices.indexOf(amount);
  if (one >= 0) return [{ thing, counts: prices.map((_, i) => +(i === one)) }];
  const low = Math.min(...prices), high = Math.max(...prices), found = [];
  // Every way to make `left` from exactly `n` items of prices[0..i]
  const fill = (i, n, left, counts) => {
    if (i < 0) { if (!n && !left) found.push([...counts]); return; }
    const rest = prices.slice(0, i);
    for (let k = 0; k <= n && k * prices[i] <= left; k++) {
      const n2 = n - k, left2 = left - k * prices[i];
      if (rest.length ? n2 * Math.min(...rest) > left2 || n2 * Math.max(...rest) < left2 : n2 || left2) continue;
      counts[i] = k;
      fill(i - 1, n2, left2, counts);
    }
  };
  for (let n = Math.ceil(amount / high); n <= Math.min(100, Math.floor(amount / low)) && found.length < 3; n++) fill(prices.length - 1, n, amount, []);
  const key = c => c.toReversed();
  return found.slice(0, 3).sort((a, b) => { const x = key(a), y = key(b), i = x.findIndex((v, j) => v !== y[j]); return i < 0 ? 0 : x[i] - y[i]; })
    .map(counts => ({ thing, counts }));
}

// What to do with a payment:
//   ignore  nothing shown
//   log     log `options[0]`, then nudge
//   ask     "Was this a cigarette?" with one option, or "What was it?" with several
//   askAny  "Any cigarettes in that?", then how many. `things` are the ones bought here before.
function recognise(state, shop, amount) {
  const ignore = { action: 'ignore' }, seen = shopOf(state, shop);
  if (!Number.isSafeInteger(amount) || amount <= 0 || seen.no.includes(amount)) return ignore;
  const here = active(state).filter(t => seen.things.includes(t));
  const options = active(state).flatMap(t => readings(state, t, amount).filter(r => here.includes(t) || items(r) <= 3));
  if (options.some(r => items(r) <= 3)) {
    const sure = options.length === 1 && here.includes(options[0].thing);
    return { action: sure ? 'log' : 'ask', options };
  }
  // Too many items, or an amount that doesn't fit. Too small to hold even one: nothing to ask.
  const things = here.filter(t => t.prices.some(p => priceOn(p, state.today) <= amount));
  if (!things.length || seen.oddNo.length >= 2) return ignore;
  return { action: 'askAny', things };
}

function answerYes(state, shop, thing, counts, time) {
  const s = state.shops[shop] = shopOf(state, shop);
  if (!s.things.includes(thing)) s.things.push(thing);
  return logItems(state, thing, counts, { shop, time });
}
// "No" and "Something else". Never asks about this amount here again.
function answerNo(state, shop, amount) {
  const odd = recognise(state, shop, amount).action === 'askAny';
  const s = state.shops[shop] = shopOf(state, shop);
  if (!s.no.includes(amount)) s.no.push(amount);
  if (odd) s.oddNo.push(amount);
}
const forgetShop = (state, shop) => { delete state.shops[shop]; };

return { MONTH, YEAR, MAX_THINGS, MAX_PRICES, rupees, makeThing, start, addThing, removeThing, changePrice, changeMost, active, priceOn,
  mostPrice, lessSaves, startCount, startSpend, oldSpend, bought, count, spent, usual, between, spentThisMonth, drops, savedSoFar, jarCoins,
  waitingCoins, coinWidth, jarAmount, jarFill, jarFull, dropIn, nextJarSize, startNextJar, logItems, notThis, nudge, recognise, answerYes, answerNo, forgetShop };
})();
if (typeof module !== 'undefined') module.exports = Rules;
