# Plink: prototype design

20 December 2026. Status: **approved.** Nothing is built yet.

Points marked **(my call)** are ones you haven't decided; change any of them.

## The idea

> Pick the thing you buy without thinking. See what it really costs you, and keep today's count in your head so you buy a little less.

People know the habit. They don't know its price. Ten cigarettes at ₹15 is ₹4,500 a month, but nobody feels it, because they only ever pay ₹15 at a time.

It isn't only about cigarettes or small amounts. It could be chocolate, energy drinks or ₹1,000 water. The user decides what "one" is and what it costs. The app never judges whether an amount is small or big.

## What we're making

A clickable web prototype, shown as a phone screen. People enter their own habit and see their own numbers. Payments and the passing of time are simulated.

**It works if** someone trying it:

1. is surprised by their own monthly number
2. can say, without looking, how many they've "had today" and what their usual is
3. doesn't feel told off when they go over

These are proposed measures **(my call)**.

## Principles

- **Reminding is the product.** Tracking only exists to feed it. If a feature doesn't help someone buy one less, it stays out.
- **Cut down, not quit.**
- **Facts, not scolding.** No red numbers, health warnings or "you failed".
- **Opening the app is optional.** The nudges should be enough.

## The story, in six moments

### 1. Setup

Three questions: what is it, what does one cost, how many on a usual day? If it comes in several prices, the user adds them all, then picks the one they buy the most (see flow 1).

```
 What's the thing?        Cigarettes
 What does one cost?      ₹15
 How many on a usual day? 10

      ₹4,500 a month
      ₹54,750 a year
```

A month is 30 days and a year is 365.

**Daily habits only (you decided).** The app is for things bought at least once a day. Choosing "a day" or "a week" was considered. Something bought once a week would have to be entered as 1 a day, and the app would then show savings that never happened. So setup says, under "How many a day?": "Works for things you buy every day." **(wording is my call)**

The user can then try a lower number and see what it saves: "8 a day instead of 10 saves ₹900 a month." This is only a preview. It never becomes a goal.

### 2. First payment

₹15 at a shop the app hasn't seen:

```
 ₹15 to Sharma Store
 Was this a cigarette?      [Yes]  [No]
```

"Yes" logs it and remembers the shop.

### 3. An ordinary day

Each logged purchase triggers a nudge, with a "Not this" button to undo a wrong guess.

```
 5 today, ₹75. Your usual is 10.           [Not this]
 9 today, ₹135. Your usual is 10.          [Not this]
```

### 4. Going over

The app keeps talking, in the same tone and the same colours.

```
 11 today, ₹165. 1 over your usual.        [Not this]
```

### 5. The next morning

One message about yesterday, measured from the starting point.

```
 You had 2 yesterday instead of 10.
 Yesterday you saved   ₹120
 Saved so far          ₹255             [Missed any?]
```

On a day at or over the starting point, it states the count and spend, then the total so far. "Missed any?" lets them add purchases the app didn't see, such as cash **(my call)**.

**You decided:** this opens as a modal over the home screen, the first time the app is opened that morning. It shows the total, then a line for each thing: its coin, how many ("× 4"), its name and the amount. No "6 instead of your old 10" and no "4 × ₹15": you took those out to keep it simple.

**You decided:** with only one thing watched there is no such list, because the user knows what they saved on. Yesterday's coins sit big in the sheet instead, and fly up into the jar when dropped.

"Drop them in" closes it and the coins fall. **You decided:** this is the only way on. There is no "Later", and nothing else closes it.

Not in `home.html` yet: "Missed any?", and the version for a day with no savings.

### 6. A month later

```
 You started at 10 a day. Now it's about 7.
 Spent this month     ₹3,600
 Saved                ₹900
 Based on what you've logged
```

(Example: a month averaging 8 a day while falling from 10 to 7.)

## Flows

All eight are written. The rules for the savings jar are under "The jar" below.

**1. Setup**

1. What's the thing?
2. What does one cost? Several prices can be added, such as ₹10, ₹15, ₹20 and ₹40 for a cold drink.
3. Which price do you pay most often? Its own screen. Skipped when there is only one price **(skipping is my call)**.
4. How many on a usual day? One number for the thing, not one for each price.
5. The number: ₹4,500 a month. The daily number times the price they buy the most.
6. Try a little less (preview only)
7. Ask to see payment notifications. Pretend in the prototype. Anyone who says no can still log by tapping.
8. Home

The full design, from the splash screen to home, is in `onboarding.md`.

**You decided** steps 2 and 3 on 20 December 2026. `rules.js` still has the old way: at most two prices, each with its own daily number.

After step 4, the user can add another thing, up to 3 in total. Step 5 then shows the combined total.

There is no welcome tour or sign-up.

**2. First payment at a new shop**

- Asks "₹15 to Sharma Store. Was this a cigarette?"
- **Yes:** logged, shop remembered, then "1 today, ₹15. Your usual is 10."
- **No:** never asks about that amount at that shop again.
- **Ignored:** waits on the home screen, then appears once more in the morning message.

**3. An everyday purchase**

- A clear amount at a known shop is logged without a question, then the nudge appears.
- **"Not this"** removes only that purchase. The shop and price stay remembered.

**4. A payment the app isn't sure about** (known shops only)

- **More than one meaning:** "₹75 to Sharma Store. What was it?" with 5 small, 3 big or Something else.
- **Doesn't fit the prices:** "₹112 to Sharma Store. Any cigarettes in that?" Yes asks how many, and logs only those items, not the full amount. No means it never asks about that amount at that shop again.
- After "No" to two different odd amounts at a shop, it stops asking about odd amounts there.
- Ignored questions work as in flow 2.

**5. Paying cash**

- **You decided (21 December 2026):** "Paid in cash?" on the home screen shows each thing's coin, with no amount. For a thing with one price, tapping its coin logs one, and the usual nudge appears with "Undo".
- For a thing with several prices, the coin opens a sheet from the bottom: "How much did you pay in cash?" with a chip for each price. Each tap adds one ("₹15 × 2"), and − takes one back. Nothing is saved until "Update", which logs them all and shows the nudge with "Undo" for the lot. Tapping outside, ×, or Escape closes it without saving.
- "Missed any?" in the morning message asks how many more (per price), then updates yesterday's count and savings without comment.
- A real app could add a home screen widget. Not in the prototype.

**6. Opening the app to check**

- One main screen, with no tabs or charts. Any unanswered question sits at the top.
- Tapping today's count lists today's purchases with time and shop, each with "Not this".
- **Savings jar:** fills as money is saved. Past 100 coins it breaks, and the coins move into a bigger jar with a new design (to do, see "The jar" below).

**7. Looking back after a month**

- Replaces the morning message on the first morning of a new month.
- Shows the starting point and current usual, then "Without the change", "You spent" and "You saved", with a link to past months.
- If nothing changed, it says so plainly: "You spent ₹4,500, the same as when you started."

**8. Changing things**

- **Price:** new purchases use the new price and past days stay as they were. The old habit is valued at the new price from that day too.
- **Starting number:** savings are recalculated from the beginning.
- **Shops:** a remembered shop can be removed.
- **Things:** one can be added or removed at any time. Removing one stops tracking it, but its savings stay in the jar **(my call)**.
- The usual can't be edited.

## Several things at once

- The user can watch up to 3 things. Each has its own price, starting point, usual and remembered shops.
- Nudges name the thing: "2 chocolates today, ₹80. Your usual is 1."
- The morning message covers all of them and gives one combined saving.
- If one payment could be either of two things, the app asks which **(my call)**.
- All savings go into one jar.

## The home screen

The savings jar is the biggest picture on it. Straight below it, the money saved so far is the biggest text. **You decided this after seeing the first three versions;** today's count was the biggest before. Then, smaller: today's count for each thing with its usual, and "Paid cash" with each thing's coin. **You took out this month's spend** on 21 December 2026.

Until the user taps "Drop in", yesterday's saving shows on that button and isn't in the big number yet. The number climbs as the coins land **(my call)**.

## The two numbers

| | What it is | Used for |
|---|---|---|
| **Starting point** | What they entered in setup: their old habit, and what they would still be spending without the app. Never moves. | Savings, in the morning message and totals |
| **Usual** | Average of the last 7 days. Falls as they cut down. | Today's "stay under" number, in the nudges |

Nobody sets a target. The usual comes from what the person actually does.

Details, all **(my call)**:

- Until there are 7 days of data, the missing days use the starting point.
- The usual is shown as a whole number and never rises above the starting point.
- Matching the usual counts as a good day. Nobody can beat their own average forever.
- Savings are the starting daily spend minus the actual spend, added up over finished days. Days over the starting point come off the next savings, so the total never visibly drops (see "The jar" below).

## How a payment is recognised

| Payment | What happens |
|---|---|
| New shop, amount fits the user's price | Ask, and remember the shop on yes |
| New shop, amount doesn't fit | Ignore |
| Known shop, clearly 1 to 3 items (15, 25, 45) | Log it and nudge |
| Known shop, could be read two ways (75 is 5 small or 3 big) | Ask which |
| Known shop, more than 3 items, or an odd amount (120, 112) | Ask "Was this for cigarettes?", and how many if yes |
| User says no | Never ask about that amount at that shop again |
| User says no to two different odd amounts at a shop | Stop asking about odd amounts there |

Gaps filled while writing the rules **(my call)**:

- At a new shop, the app asks only if the amount is 1 to 3 items. A bigger multiple, such as ₹120, is ignored there.
- An amount too small for even one item is ignored.
- Exactly at the usual, the nudge says "10 today, ₹150. That's your usual."
- When the user watches several things, the nudge starts with the thing's name: "Chocolate: 1 today, ₹40."
- The day of setup counts as a full day. A real app should skip it, because a part day looks like a saving.

**A change from our chat:** I said a ₹120 pack would simply be ignored for someone who tracks ₹15 singles. But 120 is also exactly 8 singles, so the app can't tell. It asks once, and after a "No" it never asks about that amount at that shop again.

## Prototype controls

These sit beside the phone, clearly separate from the app:

- **Make a payment:** choose a shop and an amount
- **Next day**
- **Skip a month:** fills in a gradual, made-up decline, labelled as an example
- **Start over**

Nothing typed in is saved or sent anywhere.

## Not included

- A real Android app, real payment reading, accounts or sign-in
- Streaks, records and other game elements
- The evening inbox. An unanswered question waits on the home screen instead **(my call)**

## Could Android really do this?

Probably, but it's unproven. This was a short web check, not a test.

- **Payment app notifications: the most promising route.** An open-source app, [ExpenseCC](https://github.com/jojoclt/ExpenseCC), already does this and lists Google Pay, PhonePe and Paytm. It could break when those apps change their wording. I didn't confirm that they show a notification for every outgoing payment.
- **Bank SMS: a poor fit.** News reports say [HDFC](https://www.freepressjournal.in/business/hdfc-bank-to-stop-sms-alerts-for-upi-payments-up-to-500-new-rules-effective-from-january-1) and [ICICI](https://www.gizbot.com/news/hdfc-icici-canara-bank-stop-sms-alerts-upi-payments-rs-500-january-2027-130341.html) will stop SMS alerts for payments of ₹500 or less in January 2027. Google Play also [restricts SMS access](https://support.google.com/googleplay/android-developer/answer/10208820?hl=en).
- **Reading the payment screen: possible.** [UPI Expense Tracker](https://f-droid.org/en/packages/com.goushik.upiwallet/) does it, but it needs a very broad permission, which is a hard sell for an app that promises privacy.

## Known limits

- Unlogged cash looks like a saving. The "Paid in cash?" coins, "Missed any?" and the "based on what you've logged" note help, but don't solve it.
- The starting point is the user's own guess, and people may guess low.
- The nudge comes just after paying, so it can only influence the next purchase.
- Buying in bulk, such as a pack, can make a day look better than it was.

## Approaches considered

**Format**

- Figma: easy to restyle by hand, but most people would see preset numbers.
- **Web prototype (you chose this):** everyone sees their own number, but the screens are harder to edit by hand.

**Reminding**

- Silent count: calm, but easy to forget.
- **Nudge after each purchase (chosen, because reminding is the whole goal):** may feel like a lot at 10 a day.
- Tap to log everything: builds the most awareness, but people quit.

## How it gets built (my call)

One HTML file with plain JavaScript. It opens in any browser, with nothing to install. A small self-check covers the sums and the payment rules.

## Still yours to decide

Nothing for now.

## The jar

20 December 2026. Closed for now; new ideas can be added later. How we make the flows above feel like a game. **Decided** means you said it or agreed to it. **Working rules** are my calls, which you haven't confirmed one by one. Change any of them.

### What the game is for

Making saved money something people can see and look forward to, so they keep noticing what they spend.

### Decided

- **Savings jar** on the home screen. It fills as money is saved.
- **A glass jar with visible coins.**
- **A different coin for each thing,** so the glass shows where the savings came from.
- **One jar for everything.** It holds the combined savings from all the things the user is watching, up to 3.
- **Bigger jars.** A jar holds up to 100 coins. When there are more, it breaks, a bigger jar with a new design comes out, and **all the coins move into it.** (Replaces: the user upgrades when the jar is full.) Not designed yet, see "To do".
- **How a full jar should feel:** like they have that much extra money to spend this month.
- ~~The bigger jar starts empty.~~ Replaced: the coins move over.
- **Next jar size.** What they now save in a month at their current usual, to the nearest ₹50 (₹10 under ₹1,000), and never smaller than the last jar. From 10 a day at ₹15: a usual of 7 gives ₹1,350, a usual of 5 gives ₹2,250.
- **A day over the old habit.** The jar never drains. The extra comes off the next drop: ₹30 over, then ₹120 saved, means ₹90 goes in.
- **A day with no savings.** Nothing to drop in, and the jar stays where it is.

Already agreed for the whole app, so the game follows them too:

- Facts, not scolding. No red numbers and no "you failed".
- Nobody sets a target.
- Savings are measured from the old habit entered at setup.

### Working rules

- **Reward honesty, not just low numbers.** An unlogged purchase looks like a saving, so a jar that fills by itself rewards people for not logging.
- **The morning drop.** Yesterday's savings wait outside the jar. The user checks yesterday's count, fixes it if needed, then taps to drop the money in.
- **The full jar moment.** The lid comes off and the coins pour out. "You have ₹1,700 extra. This would have gone on cigarettes, chocolate and Coke." Then an optional "What will you do with it?"
- **First jar size.** About a quarter of their old monthly spend on everything they watch, rounded, so cutting down by a quarter fills it in about a month. Rounded to the nearest ₹100: ₹4,500 a month gives a ₹1,100 jar; ₹1,200 gives ₹300. Jars under ₹1,000 round to the nearest ₹10.
- **Full jars go on a shelf.**
- **One coin for each one they didn't buy.** Had 2 instead of 10: eight ₹15 coins fall in.
- **Coin size follows price.** A ₹40 coin is bigger than a ₹15 one, so the jar fills in step with the money.
- **One thing can cover another.** ₹30 over on cigarettes and ₹40 saved on chocolate means ₹10 goes in.
- **A part coin.** When some of a saving is used up this way, the last coin is smaller. That ₹10 goes in as one small chocolate coin.
- **Removing a thing** leaves its coins in the jar.

### A jar that fills at any price

You agreed to this on 20 December 2026. The sums are in `rules.js`. The "How the jar works" board on the canvas draws them, with coin counts taken from the rules: https://claude.ai/artifact/WPGGctqZKy2rj4vJcgwy7L#artboard-JarWorks

**Why:** a full jar's value already follows the habit, but the number of coins ranges from 8 (₹1,000 water, 1 a day) to 233 (₹15 cigarettes, 30 a day). The drawn jar holds about 27.

1. **The pile's height follows the money.** Half the jar's value reaches halfway to the dotted line, and a full jar always reaches it. Coins are drawn bigger or smaller to make that true.
2. **One coin for each one not bought, always.** Eight not bought is eight coins, at any habit.
3. ~~Above 90, one coin stands for 2, 5 or 10 items.~~ Replaced by the 100-coin limit and the bigger jar.
4. **Dearer coins are bigger, up to twice as wide.** Otherwise a ₹1,000 coin would make a ₹15 one invisible.
5. **Finer rounding for small jars:** to the nearest ₹10 under ₹1,000. ₹1 sweets, 5 a day, gives a ₹40 jar instead of ₹50. This replaces the ₹50 minimum.

**Also considered:** coins that all look the same and stand for a fixed amount (simple, but loses "one coin for each one you didn't buy"), and a jar that changes size (the face and layout would shift for every person).

### Maybe later

Brainstormed and parked. Not part of the prototype.

- **A jar you can play with.** Coins clink, pile up and slide when the phone tilts.
- **A new jar each time.** Every upgrade is a different design, and the shelf becomes a collection.
- **What the jar could buy.** As it fills, it passes things at that price: a chai, a movie ticket, a dinner.
- **A small character** who lives by the jar and reacts to drops. Must never look sad or disappointed.
- **A shared jar** with a friend or partner. Conflicts with privacy.

### To do: the bigger jar

**You decided (28 December 2026):** later, once the rest of the app is finished. Remind the user then.

- Design the new jar, the old one breaking, and the coins moving over.
- `rules.js` still has the old way: a jar is full by money (`jarFull`), and the next one starts empty (`startNextJar`). Nothing on screen uses that yet. Until this is built, a jar can pass 100 coins and nothing happens.
- To settle then: how many coins the bigger jar holds, what happens to the dotted line and the "extra money to spend" moment, and the shelf of full jars.
- The "How the jar works" board on the canvas still shows the old rules.

### Decided against

- **A clay gullak that gets smashed.** You want a glass jar with the coins visible.
- ~~Pouring a full jar into the bigger one.~~ You changed your mind: the coins now move over when the jar breaks.
- **Guess yesterday.** A morning guessing game before the real count.
- **Streaks, badges, points and records,** for now.

## Background (from the first brief, 19 December 2026)

Kept from `context.md`, the first brief, now removed. Its other ideas (a 7-day comparison screen, an evening inbox, a 3-week Figma plan) were replaced by this document.

**The problem**

- Bank and UPI data show only the shop and the amount, not what was bought. A ₹20 payment to a small shop could be a cold drink, chips or tea, so general expense trackers can't tell.
- Asking for a note on every payment adds a step, and people quit manual tracking. UPI already has an optional note field and most people skip it.
- Some purchases are sensitive and people won't record them honestly.
- Many small purchases are in cash, which no app can see.

**Privacy**

- Private by default: data stays on the device, and the app says so at the start.
- A neutral "Other / private" option that still counts toward totals.
- No health warnings. Shame makes people hide things and the data goes bad.

**What already exists** (from app listings, blogs and reviews, not first-hand testing)

- UPI apps get complaints about clutter and ads (PhonePe, Paytm); Google Pay is seen as cleaner but with failed payments. Sources: beebom.com/best-upi-apps-in-india, techenclave.com/t/upi-app-recommendation-alternatives-to-paytm/255265
- Splitwise limits free users to 3 expenses a day; Pro is ₹149 a month or ₹999 a year in India. Source: itvoice.in (Splitwise restrictions article)
- Trackers that read bank SMS: Walnut, ET Money, Koshly, AuditMint, Tab.it, FinArt and others. Weak spots: SMS permission and privacy, wrong categories, Walnut stability issues. Sources: moonproduct.pages.dev/insights/upi-expense-tracker-india-2026, pocketclear.app/blog/best-expense-tracker-india.html
- Apps using RBI's Account Aggregator (bank and UPI data without SMS): Fold, CRED Money, Pocket, Finanjo, jUMPP, Jupiter. jUMPP's AI recommends budgets; Google Pay shows monthly UPI summaries by category. Sources: apps.apple.com/in/app/id1626994334, techcrunch.com/2024/07/24/cred-launches-personal-finance-manager-for-indias-affluent/, blog.jumpp.finance/future-of-finance/ai-expense-tracker-app/
- CRED: users feel reward value has dropped, and redemption is confusing. Source: yellowslice.in/blog/cred-app-review-5-tips-for-improving-the-ux
- **Gap that seems open (unverified):** a habit-focused, privacy-first tracker where you choose what to watch, matched by price, with a non-judgmental daily boost. Only a handful of searches were run. Check before claiming it anywhere.

## The name

**You decided** on 20 December 2026: the app is **Plink**, the sound of a coin dropping in, and so is the jar. "Spend Watch" was too generic. The jar's own name in Hindi (Barni), another coin sound (Khanak) and the idea itself (One Less, Ek Kam) were considered.

From a quick search, not a legal check: a gaming app is already called Plink and its company has US trademarks, Plinqit is a US savings app, and plink.com, .app, .in and .co.in are registered. Get a trademark check before a real launch.

- Never add chance or prizes: the name is close to Plinko, a gambling game with a falling ball.
- Don't call it "Plink Jar": Jar is a big savings app in India.

## Order of work

No screen gets made until steps 1 to 4 are settled.

1. Finalise all the flows: **done**
2. Finalise the gamification (see "The jar" above): **done for now**
3. Finalise the design direction, from references you supply: **done** (see `visual style.md`)
4. Finalise typography and spacing: **done** (see `visual style.md`)
5. The sums and payment rules: **done** (`rules.js`; `node rules.test.js` checks them against the examples here)
6. The home screen: **next**
7. A design system made from the home screen, for every other screen to follow: **made** (`design-system.html`)
8. Decide what comes next

## Copy review (22 December 2026)

**You decided:** apply the UX copy review in full. Nudges below the usual now say "Your usual is N." (never "One more is your usual.", which read as an invitation). Words used everywhere: **spot** for payments, **usual** for the daily number, **Drop them in** for the coins, **Yesterday you saved** for the morning card. The cash sheet button says what it logs ("Add ₹30").
