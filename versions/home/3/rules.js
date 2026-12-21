// Spend Watch: the sums and payment rules from design.md and gamification.md. No screens in here.
// Days are whole numbers: 0 is the day of setup. Money is in whole rupees.
// shortcut: day 0 counts as a full day, a real app should skip a part day so it doesn't look like a saving.

const Rules = (() => {
const MONTH = 30, YEAR = 365, MAX_THINGS = 3, MAX_COINS = 90;
const sum = (list, f) => list.reduce((t, x) => t + f(x), 0);
const rupees = n => '₹' + n.toLocaleString('en-IN');
// Jar sizes: to the nearest 10 under 1,000, then to the nearest `step`
const jarSize = (n, step) => { const r = n < 1000 ? 10 : step; return Math.max(10, Math.round(n / r) * r); };

// ---- Setup ----

// prices: [{ amount: 15, daily: 10 }], with an optional second price
function makeThing(name, prices, day = 0) {
  const whole = n => Number.isSafeInteger(n) && n > 0;
  if (!name.trim()) throw new RangeError('A thing needs a name');
  if (prices.length < 1 || prices.length > 2) throw new RangeError('A thing has one or two prices');
  if (!prices.every(p => whole(p.amount) && whole(p.daily))) throw new RangeError('Price and daily number must be whole and above 0');
  if (prices.length === 2 && prices[0].amount === prices[1].amount) throw new RangeError('The two prices must differ');
  return { name: name.trim(), from: day, until: Infinity,
    prices: prices.map(p => ({ daily: p.daily, history: [{ from: day, amount: p.amount }] })) };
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

const changePrice = (state, price, amount) => {
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new RangeError('Price must be whole and above 0');
  price.history = [...price.history.filter(h => h.from < state.today), { from: state.today, amount }];
};

// ---- What one day looked like ----

const active = (state, day = state.today) => state.things.filter(t => t.from <= day && day < t.until);
const priceOn = (price, day) => (price.history.findLast(h => h.from <= day) ?? price.history[0]).amount;
const startCount = thing => sum(thing.prices, p => p.daily);
const startSpend = (thing, day) => sum(thing.prices, p => p.daily * priceOn(p, day));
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

// How many items one coin stands for: 1, unless a full jar would need more than MAX_COINS.
// Then the thing with the most coins goes up a step (2, 5, 10, 20...) until they fit. Returns a Map, thing to number.
function itemsPerCoin(state) {
  const day = sum(state.things, t => startSpend(t, state.today));
  const per = new Map(state.things.map(t => [t, 1]));
  const coins = t => state.jar.size * startCount(t) / day / per.get(t);
  while (sum(state.things, coins) > MAX_COINS) {
    const most = state.things.reduce((a, b) => coins(b) > coins(a) ? b : a), n = per.get(most);
    per.set(most, String(n)[0] === '2' ? n * 2.5 : n * 2);
  }
  return per;
}

// One coin for each one not bought, or for each few. If part of the saving was used up, the last coin is smaller.
function coinsFor(state, first, last) {
  const amounts = drops(state), per = itemsPerCoin(state), coins = [];
  for (let d = first; d <= last; d++) {
    let left = amounts[d];
    for (const t of active(state, d)) t.prices.forEach((p, i) => {
      const had = bought(state, t, d).filter(x => x.price === i).length;
      for (let n = had; n < p.daily && left > 0; n += per.get(t)) {
        const value = Math.min(left, Math.min(per.get(t), p.daily - n) * priceOn(p, d));
        coins.push({ thing: t, value });
        left -= value;
      }
    });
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
  const per = itemsPerCoin(state);
  const cheapest = Math.min(...state.things.flatMap(t => t.prices.map(p => priceOn(p, state.today) * per.get(t))));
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

// Every way an amount could be made from a thing's prices: 75 is 5 small or 3 big
function readings(state, thing, amount) {
  const [a, b] = thing.prices.map(p => priceOn(p, state.today)), out = [];
  if (!b) return amount % a ? [] : [{ thing, counts: [amount / a] }];
  for (let n = 0; n * b <= amount; n++) if ((amount - n * b) % a === 0) out.push({ thing, counts: [(amount - n * b) / a, n] });
  return out;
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

return { MONTH, YEAR, MAX_THINGS, rupees, makeThing, start, addThing, removeThing, changePrice, active, priceOn,
  startCount, startSpend, oldSpend, bought, count, spent, usual, between, spentThisMonth, drops, savedSoFar, jarCoins,
  waitingCoins, itemsPerCoin, coinWidth, jarAmount, jarFill, jarFull, dropIn, nextJarSize, startNextJar, logItems, notThis, nudge, recognise, answerYes, answerNo, forgetShop };
})();
if (typeof module !== 'undefined') module.exports = Rules;
