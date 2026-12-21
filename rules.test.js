// The examples in design.md. Run: node rules.test.js
const assert = require('node:assert/strict');
const R = require('./rules.js');
const same = assert.deepEqual;
const cig = () => R.makeThing('Cigarettes', [{ amount: 15, daily: 10 }]);
const two = () => R.makeThing('Cigarettes', [{ amount: 15, daily: 10 }, { amount: 25 }]);
const choc = () => R.makeThing('Chocolate', [{ amount: 40, daily: 1 }]);
const days = (s, thing, counts) => { for (const n of counts) { R.logItems(s, thing, [n]); s.today++; } };
const total = coins => coins.reduce((t, c) => t + c.value, 0);

{ // Setup
  const c = cig(), s = R.start([c]);
  same(R.oldSpend(s, 0) * R.MONTH, 4500);
  same(R.oldSpend(s, 0) * R.YEAR, 54750);
  same(R.rupees(164250), '₹1,64,250');
  same(s.jar.size, 1100);
  same(R.start([R.makeThing('Coke', [{ amount: 40, daily: 1 }])]).jar.size, 300);
  for (const bad of [[], [{ amount: 0, daily: 1 }], [{ amount: 15, daily: 1.5 }], [{ amount: 15, daily: NaN }], [{ amount: 15, daily: 1 }, { amount: 15, daily: 2 }]])
    assert.throws(() => R.makeThing('x', bad), RangeError);
  assert.throws(() => R.start([cig(), cig(), cig(), cig()]), RangeError);
}
{ // Nudges
  const c = cig(), s = R.start([c]);
  R.logItems(s, c, [5]); same(R.nudge(s, c), '5 today, ₹75. Your usual is 10.');
  R.logItems(s, c, [4]); same(R.nudge(s, c), '9 today, ₹135. One more is your usual.');
  R.logItems(s, c, [1]); same(R.nudge(s, c), '10 today, ₹150. That’s your usual.');
  const last = R.logItems(s, c, [1]); same(R.nudge(s, c), '11 today, ₹165. 1 over your usual.');
  R.notThis(s, last); same(R.count(s, c), 10);
}
{ // Savings: 1 yesterday then 2, so 135 + 120 = 255
  const c = cig(), s = R.start([c]);
  days(s, c, [1, 2]);
  same([R.drops(s), R.savedSoFar(s)], [[135, 120], 255]);
  same(R.usual(s, c), 8); // (5 days of 10, then 1 and 2) / 7 = 7.57
}
{ // 30 over, then 120 saved: 90 goes in, as 6 coins
  const c = cig(), s = R.start([c]);
  days(s, c, [12, 2]);
  same(R.drops(s), [0, 90]);
  same(R.waitingCoins(s).map(x => x.value), [15, 15, 15, 15, 15, 15]);
  same(R.jarAmount(s), 0); R.dropIn(s); same([R.jarAmount(s), R.waitingCoins(s).length], [90, 0]);
}
{ // 30 over on cigarettes, 40 saved on chocolate: 10 goes in
  const c = cig(), h = choc(), s = R.start([c, h]);
  days(s, c, [12]);
  same(R.waitingCoins(s), [{ thing: h, value: 10 }]);
}
{ // The usual never goes above the starting point
  const c = cig(), s = R.start([c]);
  days(s, c, [12, 12, 12, 12, 12, 12, 12]);
  same(R.usual(s, c), 10);
}
{ // Next jar: usual of 7 gives 1,350, usual of 5 gives 2,250
  for (const [n, size] of [[7, 1350], [5, 2250]]) {
    const c = cig(), s = R.start([c]);
    days(s, c, Array(30).fill(n));
    R.dropIn(s); assert(R.jarFull(s));
    const had = R.jarAmount(s), all = R.savedSoFar(s);
    R.startNextJar(s);
    same([s.jar.size, R.jarAmount(s), s.shelf[0].amount, R.savedSoFar(s)], [size, 0, had, all]);
    assert.throws(() => R.startNextJar(s));
  }
}
{ // A month at 8 a day: 3,600 spent, 900 saved
  const c = cig(), s = R.start([c]);
  days(s, c, Array(30).fill(8));
  same(R.between(s, 0, 29), { old: 4500, now: 3600 });
  same([R.savedSoFar(s), R.spentThisMonth(s)], [900, 0]);
}
{ // New price: past days stay, the old habit moves to it from today. Removing a thing keeps its savings.
  const c = cig(), s = R.start([c]);
  days(s, c, [2]);
  R.changePrice(s, c.prices[0], 20);
  same([R.oldSpend(s, 0), R.oldSpend(s, 1)], [150, 200]);
  days(s, c, [2]);
  same(R.drops(s), [120, 160]);
  R.removeThing(s, c); s.today++;
  same([R.savedSoFar(s), total(R.waitingCoins(s))], [280, 280]);
  // New starting number: savings worked out again from the beginning
  c.daily = 5; same(R.drops(s), [45, 60, 0]);
}
{ // Recognising payments
  const c = two(), s = R.start([c]), act = (a, shop = 'Sharma Store') => R.recognise(s, shop, a).action;
  same([act(15), act(112), act(120)], ['ask', 'ignore', 'ignore']); // new shop
  R.answerYes(s, 'Sharma Store', c, [1]);
  same([15, 25, 45, 40].map(a => act(a)), ['log', 'log', 'log', 'log']);
  same(R.recognise(s, 'Sharma Store', 75).options.map(o => o.counts), [[5, 0], [0, 3]]);
  same([act(75), act(120), act(112), act(8), act(-5), act(NaN)], ['ask', 'askAny', 'askAny', 'ignore', 'ignore', 'ignore']);
  R.answerNo(s, 'Sharma Store', 112); same([act(112), act(120)], ['ignore', 'askAny']);
  R.answerNo(s, 'Sharma Store', 120); same([act(120), act(130), act(15), act(75)], ['ignore', 'ignore', 'log', 'ask']);
  R.answerNo(s, 'Tea Stall', 15); same([act(15, 'Tea Stall'), act(25, 'Tea Stall')], ['ignore', 'ask']);
  same(act(15, 'constructor'), 'ask');
  R.forgetShop(s, 'Sharma Store'); same(act(15), 'ask');
}
{ // One payment, two possible things: ask which
  const c = cig(), k = R.makeThing('Coke', [{ amount: 30, daily: 1 }]), s = R.start([c, k]);
  R.answerYes(s, 'Shop', c, [1]);
  same(R.recognise(s, 'Shop', 30).action, 'ask');
  same(R.recognise(s, 'Shop', 15).action, 'log');
  same(R.nudge(s, c), 'Cigarettes: 1 today, ₹15. Your usual is 10.');
}
{ // A full jar takes about a month at a quarter less, at any price
  const habits = [[[1, 1]], [[1, 5]], [[2, 3]], [[10, 1]], [[10, 4]], [[15, 10]], [[15, 30]], [[1, 100]], [[125, 2]], [[1000, 1]], [[1000, 3]],
    [[15, 10], [1000, 1]], [[15, 30], [1, 60], [10, 20]]];
  for (const habit of habits) {
    const s = R.start(habit.map(([amount, daily], i) => R.makeThing('Thing ' + i, [{ amount, daily }])));
    const name = JSON.stringify(habit), days = s.jar.size / (R.oldSpend(s, 0) / 4);
    assert(days >= 27 && days <= 41, `${name} takes ${days} days`);
    s.today = 1; // a day with none bought: the coins are worth exactly what was saved
    const coins = R.waitingCoins(s);
    same(total(coins), R.oldSpend(s, 0));
    for (const c of coins) assert(R.coinWidth(s, c) >= 0.6 && R.coinWidth(s, c) <= 2);
    R.dropIn(s); same(R.jarFill(s), Math.min(1, R.oldSpend(s, 0) / s.jar.size));
  }
}
{ // 30 a day: 22 not bought is 22 coins, all the same
  const c = R.makeThing('Cigarettes', [{ amount: 15, daily: 30 }]), s = R.start([c]);
  days(s, c, [8]);
  same(R.waitingCoins(s).map(x => x.value), Array(22).fill(15));
}
{ // 10 a day: 8 not bought is 8 coins
  const c = cig(), s = R.start([c]);
  days(s, c, [2]);
  same(R.waitingCoins(s).length, 8);
}
{ // Three things at once: still one coin for each one not bought
  const c = cig(), h = R.makeThing('Chocolate', [{ amount: 40, daily: 2 }]), k = R.makeThing('Coke', [{ amount: 40, daily: 2 }]), s = R.start([c, h, k]);
  R.logItems(s, c, [6]); R.logItems(s, h, [1]); R.logItems(s, k, [1]); s.today++;
  same([c, h, k].map(t => R.waitingCoins(s).filter(x => x.thing === t).length), [4, 1, 1]);
}
{ // Small jars round to 10
  same(R.start([R.makeThing('Sweet', [{ amount: 1, daily: 5 }])]).jar.size, 40);
}
{ // Several prices, one daily number: onboarding.md, "Changes to the sums"
  const drink = () => R.makeThing('Cold drink', [{ amount: 10 }, { amount: 15 }, { amount: 20, daily: 2 }, { amount: 40 }]);
  const d = drink(), s = R.start([d]);
  same([R.oldSpend(s, 0) * R.MONTH, R.oldSpend(s, 0) * R.YEAR], [1200, 14600]);
  same([R.startCount(d), R.mostPrice(d, 0)], [2, 20]);
  // One day each: what was bought at each price, and the coins
  for (const [counts, coins] of [[[0, 0, 1, 0], [20]], [[2, 0, 0, 0], [20]], [[1, 0, 1, 0], [10]], [[0, 0, 0, 1], []], [[0, 0, 0, 0], [20, 20]], [[0, 1, 0, 0], [20, 5]]]) {
    const t = drink(), day = R.start([t]);
    R.logItems(day, t, counts); day.today++;
    same(R.waitingCoins(day).map(c => c.value), coins, JSON.stringify(counts));
    same(total(R.waitingCoins(day)), R.savedSoFar(day));
  }
  // Payments: an exact price is one item, other amounts offer the 3 readings with the fewest items
  const k = drink(), p = R.start([k]);
  R.answerYes(p, 'Known', k, [0, 0, 1]);
  same(R.recognise(p, 'Known', 40), { action: 'log', options: [{ thing: k, counts: [0, 0, 0, 1] }] });
  same(R.recognise(p, 'Known', 30).options.map(o => o.counts), [[3, 0, 0, 0], [0, 2, 0, 0], [1, 0, 1, 0]]);
  same(R.recognise(p, 'New shop', 15).action, 'ask');
  same(R.recognise(p, 'Known', 7).action, 'ignore');
  // A big odd amount stays quick
  const odd = R.start([R.makeThing('Odd', [{ amount: 7, daily: 1 }, { amount: 9 }, { amount: 11 }, { amount: 13 }])]), t0 = Date.now();
  R.recognise(odd, 'Shop', 9998); assert(Date.now() - t0 < 500, 'too slow');
  // A little less
  const oneADay = R.makeThing('Cold drink', [{ amount: 20, daily: 1 }]);
  same([R.lessSaves(drink(), 1), R.lessSaves(oneADay, 1)], [600, 86]);
  // A new "bought most" counts from that day, like a price change
  const m = drink(), ms = R.start([m]);
  days(ms, m, [0]);
  R.changeMost(ms, m, 3);
  same([R.oldSpend(ms, 0), R.oldSpend(ms, 1), R.mostPrice(m, 0), R.mostPrice(m, 1)], [40, 80, 20, 40]);
  // Bad setups
  for (const bad of [[{ amount: 1 }, { amount: 2 }, { amount: 3 }, { amount: 4 }, { amount: 5, daily: 1 }], [{ amount: 10 }], [{ amount: 10, daily: 1 }, { amount: 20, daily: 1 }], [{ amount: 10, daily: 1 }, { amount: 10 }]])
    assert.throws(() => R.makeThing('x', bad), RangeError);
  assert.throws(() => R.changeMost(ms, m, 4), RangeError);
}
console.log('All rules check out');
