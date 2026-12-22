# Plink: onboarding design

20 December 2026. Status: **approved.** Splash is being built first.

From the splash screen to the first look at home. **Decided** means you said it or agreed to it. **(my call)** marks what I filled in; change any of it. Where this differs from `design.md`, this wins.

## Why

People know their habit but not its price. Setup is where they find out, from their own answers. It works if they are surprised by their monthly number, and reach home knowing what the jar is for.

## Goals

- From "Continue" to the monthly number in under a minute for one thing **(my call)**
- One question per screen, asked by the jar
- Works for a thing with one price or several

## Not included

- A tour, sign-up or login
- Suggested items. The first question is a plain text box.
- Working buttons on the home screen at the end. It is there to look at; connecting it comes later.
- Choosing a price when tapping "Paid cash". Designed with home.
- The bigger jar (`design.md`, "The jar")
- Targets and daily goals (decided 21 December). Maybe later, after onboarding: a pop-up asking if they want to set one, as Duolingo does.

## What would make it fail

- It feels like filling in a form
- It feels like being told off about money
- Coins seem to be lost on the way to home

## Approaches considered

- **One onboarding file with one jar throughout (you chose this).** Nothing reloads, so the sun can become the lid and the jar can settle into home. A version covers the whole flow, not one question.
- **A file for each screen.** Each question gets its own history, but the jar blinks between screens and there are about eight files to keep in step.
- **Inside the home screen file.** All buttons work, but both screens share one history and a change to one could break the other.

## The flow

```
1 Splash → 2 What is it? → 3 What does one cost? → 4 Which do you buy most?
→ 5 How many on a usual day? → 6 The number → 7 How it works (4 points) → 8 Home
                          ↑___ "Add another thing" goes back to 2, up to 3 things
```

**Decided:** this order, and that step 4 is skipped when there is one price. Wording everywhere is a first draft, to be improved later.

### 1. Splash

**Decided:** sunrise, the sun turns into the lid, it spins, then turns to reveal the jar with coins inside. No dotted line. Then "Continue" appears.

1. The sun rises into the sunrise sky. It is a plain round sun with no face.
2. It grows ridges round its edge: it is the lid, seen from above. It spins.
3. Still turning, it tips to its side. The jar was hidden behind it all along and comes into view, its coins and face turning too. **You decided** it should look like a 3D jar here; stretching out from under the lid was tried first and seemed to come from nowhere.
4. It stops as the jar drawn everywhere else, asleep, then wakes up laughing. Coins of all three kinds are inside.
5. "Plink" and "Continue" fade in. **You decided** Plink is both the app and the jar, so this also says who is asking the questions.

   Under the name, **you decided (copy review, 22 December 2026):** "See what your everyday buys really cost. Buy a little less, keep the difference." The name is the biggest text. **You decided** it all sits centred under the jar, which glides up to the top of the hill to make room. The name in the sky, and everything on a cream sheet, were considered (version 4 in the panel).

About 4 seconds in all. Tapping anywhere skips to the end **(my call)**. It turns like a solid thing but keeps the jar's flat colours, and ends as the same jar as home **(my call)**.

**Decided:** on "Continue" the coins hop out and off the screen. The jar is then empty until home.

### 2. What is it?

> **What do you buy every day without thinking?**
> [ text box ]
> [Continue]

Up to 24 letters. A name already added shows "You’ve already added that." **(my call)**

### 3. What does one cost?

The item's name sits above as a small label. The question doesn't repeat it, because "What does a cigarettes cost?" reads wrong.

> Cold drink
> **What does one cost?**
> Price changes? Add each one.
> [₹10 ×] [₹15 ×] [₹20 ×]
> [ ₹ 40 ]  [Add another price]
> [Continue]

All **(my call)**:

- Up to 4 prices, whole rupees, ₹1 to ₹9,999. They line up from low to high.
- A price typed but not added still counts when "Continue" is tapped.
- The same price twice is added once.
- At 4 prices the text box goes away.

### 4. Which price do you pay most often?

The prices as big buttons, one choice, then "Continue".

### 5. How many on a usual day?

A number with − and + beside it, which can also be typed. 1 to 100, starting at 1 **(my call)**. Below: "Works for things you buy every day."

### 6. The number

```
 ₹1,200                          (biggest text)
 a month on cold drink
 2 a day at ₹20. That's ₹14,600 a year.
 [Start saving]
 Add another thing
```

- **Decided (21 December):** the button here says "Start saving".
- Daily number × the price they buy most × 30, or × 365 for the year.
- With several things: the total, then a line for each with its coin, name and monthly amount.
- "Add another thing" goes away at 3.
- The jar rests here. It reacts to saving, never to spending.
- A number too long for one line gets smaller to fit **(my call)**.

### 7. How it works

**Decided (21 December):** after the number, the jar explains how it works in its own voice, in four points, then home. "A little less" and the separate payments step are gone. Nobody sets a goal (see "Not included").

**Decided:** one point per screen; the jar stays and only the cream sheet changes. Payment access is asked on point 2, notification access on point 3.

Wording is a first draft **(my call)**, in the jar's voice. On point 2, with several things, it names them all ("cold drink, chocolate and chai").

1. **Every one you skip is saved.** In a speech bubble above the jar, its tail pointing down at the lid (decided). Below it, tally marks, one per item a day (decided, 21 December; the bill counting down was tried as B in version 12):
   - All marks start pale, like home's marks not used yet.
   - The ones still bought fill in; the rest lift off, turn into coins and drop into the jar one at a time.
   - The count under the marks goes down as each coin lands: "10 cold drink a day" → 9 → … → 5.
   Half are skipped, at least 1, for the thing that costs most a month; at 1 a day, a week of marks with one day skipped **(my call)**. The coins fade when moving on; point 4 brings the same coins back as yesterday's savings **(my call)**. Tap to replay.
   [Continue]
2. **I can spot your payments** In the bubble above the jar, no sheet, like point 1 (decided, 21 December). A bank alert drops in at the top of the phone ("Paid ₹20 to Sharma Store via UPI"); the jar looks up at it, face lifted, and follows it down as it lands under the jar. A "Cold drink, spotted" tag pops in, then the line below with a lock (decided; payments floating past was tried as A in version 17). Only the first thing gets an alert, and the shop is made up **(my call)**.
   When you pay for cold drink, I spot it, so you never have to log it. Nothing leaves your phone.
   [Allow] Not now
3. **I nudge you right after you buy.** In the bubble, no sheet (decided, 21 December). A day of nudges (decided; a single nudge following the payment, and nudges with tally marks, were the other ideas): three of Plink's nudges, worded by `rules.js`, stack under the jar with a time each (9:10 am, 1:30 pm, 6:45 pm): once, at the usual, one over. At 1 a day there are two. The first drops in and waits at the top while the jar looks up, as on point 2; the others come quicker. The jar hops as each lands, the same for one over **(my call)**.
   So you always know where today stands.
   [Allow notifications] Not now
4. **Every morning, I show you yesterday's savings.** In the bubble, no sheet (decided, 21 December). Night to morning, plus the tap (decided; just watching the coins drop, and a week of mornings, were the other ideas): the splash's night sky fades in with the jar asleep, morning comes back as it wakes, and yesterday's message drops in at the top, waits and lands under the jar, as on point 2: "You had 1 cold drink yesterday instead of 2. Saved yesterday ₹20", with its coins on it, worked out by `rules.js` from point 1's example **(my call)**.
   Come back to drop them in the jar.
   [Drop them in] flies the coins into the jar, then the button says [Continue], which goes to home

All **(my call)**:

- "Allow" and "Not now" both move on. Nothing real is asked in the prototype. No warning and no second ask.
- On "Not now" the jar looks briefly curious, never sad. On "Allow" it squints happily.
- The back arrow works on all four; back from point 1 goes to the number.
- None of the wording mentions a goal or a target.

### 8. Home

The real home layout with their things: empty jar, dotted line back, ₹0 saved, 0 today. In place of "₹0 spent this month":

> Coins you save today arrive tomorrow morning.

**(my call)** You liked "Your first coins come tomorrow morning", but that isn't true for someone who buys their usual amount, so this says the same without a promise.

## On every screen

- **The jar stays (decided).** It is drawn once and moves and resizes between steps. Questions sit in the cream sheet below it.
- **Faces:** laughing on the splash, resting on the number and after **(my call)**. While asking, **you decided** the jar reacts: it looks down at the sheet, its eyes follow what you type, it blinks every few seconds, squints happily when an answer becomes valid or a price is added, looks at the price you pick, bobs on − and +, and hops on "Continue". At a mistake it tilts its head, curious. It never frowns.
- **The coin (you decided):** once the thing has a name, its coin pops up above the lid, held up rather than put in the jar, because coins in the jar mean money saved. It grows with the highest price, then with the price bought most. On the number step it goes beside the thing's name.
- **Back arrow** on steps 2 to 7, top left, keeping all answers. On the first question it returns to the finished splash. On the first question for another thing it returns to the number.
- **"Continue" looks unavailable** until there is a valid answer. Enter does the same as "Continue".
- **Mistakes** are stated below the box in plain words, in the normal text colour with no red. Example: "Use a whole number, like 20."
- **Keyboard (my call):** steps 2 and 3 keep the bottom 300 for a phone keyboard, so the jar is small there. A plain picture of one slides up; you type on your computer's keyboard.
- **Sky:** morning throughout.
- **Less motion:** the splash shows the finished jar straight away, and the coins fade.
- **Screen readers:** each question is a heading that is read out when it appears, and boxes have labels.
- Nothing typed is saved or sent anywhere.

## Changes to the sums

In `rules.js`, with examples in `rules.test.js`:

- A thing has 1 to 4 prices, one marked as bought most, and **one daily number**. This replaces two prices with a daily number each.
- Old daily spend = daily number × the price bought most. Jar size, usual and savings follow from it.
- **Savings** = old daily spend − what was really paid. With 2 a day at ₹20:

  | Bought | Saved | Coins |
  |---|---|---|
  | one ₹20 | ₹20 | one ₹20 |
  | two ₹10 | ₹20 | one ₹20 |
  | one ₹20 and one ₹10 | ₹10 | one ₹10, smaller |
  | one ₹40 | ₹0 | none |

- **Coins:** one for each one not bought, worth up to the price bought most. Saving left over from buying cheaper goes in as extra coins, each worth at most that price.
- **Payments:** an amount that is exactly one of the prices is one item. ₹40 is one ₹40 drink, not two ₹20. At a known shop it is logged, with "Not this" to undo. If it fits two things, the app still asks which. Other amounts work as before, offering the 3 readings with the fewest items **(my call)**.
- Changing a price, the daily number, or which is bought most follows flow 8 in `design.md`. A new "bought most" counts from that day, like a price change **(my call)**.

## Changes to shared files

- `parts.js`: the jar can be drawn with no things chosen yet, with any coins, and without the dotted line. The home screen uses the price bought most where it now uses the first price, and has the day-one line.
- `design-system.css` and `design-system.html`: text box, price chip, choice button, − and + number, unavailable button, message for mistakes, back arrow, plain text button. Added once you say the screens are final; until then they live in the onboarding file.
- The home screen must look exactly as it does now. Frozen versions are not touched.

## Files

- `onboarding-screen.html`: the whole flow. Root marked `data-screen`, loads `versions-play.js`.
- `onboarding.html`: the versions panel, copied from `home.html`.
- Beside the phone: a **Step** picker that jumps to any step with the cold drink example filled in, and **Start over**. The versions panel needs the picker to show a change on the right step. A jump to the splash plays it.

## Order

1. Splash, for you to react to
2. The sums, with their checks
3. Steps 2 to 8
4. Home, and checking that the existing home is unchanged

## Done when

- `node rules.test.js` passes, including the table above
- These work from splash to home: one price; four prices; three things; 1 a day; going back and changing an answer; keyboard only; less motion
- ₹20 × 2 a day shows ₹1,200 a month and ₹14,600 a year

## Left to the builder

Exact timings, sizes and positions within the design system, how the sun becomes the lid, and how the code is organised.

## Build plan

Was `onboarding-plan.md`. All done, home included (version 22, 21 December 2026).

**How it is built:** one page, `onboarding-screen.html`, draws the jar once and changes only what is below it. Sums come from `rules.js`, drawings from `parts.js`. Animations start from an earlier look and end on the page's real state, so finishing or skipping them always gives the right picture.

**Rules while building**

- Follow this document for every word, limit and number on screen.
- Only colours, text sizes and spacing from `design-system.css`. No red. Amounts as ₹1,200, through `Rules.rupees`.
- The home screen's HTML must not change by one character: the versions panel compares it with the frozen copies.
- Never edit `versions/`.
- Not a git repository: `sh save-version.sh onboarding` before each change the user asks for.
- New parts stay in `onboarding-screen.html` until the user says the screens are final.

**Calls made while building**

- `makeThing(name, prices, day = 0)` takes 1 to 4 prices, and exactly one has `daily`, the one bought most. The daily number lives on the thing (`thing.daily`, with `thing.most` as a history like prices).
- Also in `rules.js`: `mostPrice(thing, day)`, `changeMost(state, thing, index)`, `lessSaves(thing, daily)` (a month). The 3 readings of an amount keep the old order, fewest of the dearest price first. A day with nothing bought gives one coin per item, then nothing extra.
- Steps in `go(step)`: `splash, item, price, most, daily, number, how1` to `how4`. The Step picker's value for `item` is `empty`, so the versions panel can compare it with version 5.

**Cases to keep working**

- Tapping during the splash, or tapping "Continue" twice: skips cleanly, and the coins leave once
- Going back and changing prices after choosing "bought most": the choice is cleared if that price is gone
- A price typed but not added, then "Continue": it counts
- A very long monthly number, ₹9,999 × 100 a day: shrinks to one line
- An item name with `<` or `&` in it: shown as typed

**Home** (from "Continue" on `how4`: `goHome()` draws `phone()` from `parts.js` with `firstDay = true`, set only by onboarding; paying cash and Undo work as on home)

- [x] Jar settles into home with the dotted line back, ₹0, and "Coins you save today arrive tomorrow morning."
- [x] Home screen unchanged: `firstDay` is off unless onboarding sets it
- [ ] Walk every case under "Done when" above (checked so far: one cold drink with four prices, in headless Chrome)
- [x] Update `CLAUDE.md`, then remind the user about the bigger jar
