# Session summary: cleanup, full flow, cash by coin (21 December 2026)

This session tidied the folder, built the step from onboarding into home, added one page to open everything from, and redesigned how cash payments are logged. Both hosted pages are up to date: [home](https://claude.ai/artifact/LmgwNWkJBKRw1u2fmGEAq3) is at version 13, [onboarding](https://claude.ai/artifact/MVRA38hspb36FZXaszFzZ1) at version 26.

## Folder cleanup

- **Moved to the Trash,** into one folder named `plink-cleanup-2026-12-21`, so they can be brought back:
  - `context.md`
  - `gamification.md`
  - `onboarding-plan.md`
  - the old `summary.md`
  - `drawings/`
  - `graphify-out/`
  - `home-variations.html`
- **Merged:**
  - `gamification.md` is now "The jar" in `design.md`.
  - What only `context.md` had (the problem, the privacy rules, the competitor research) is now "Background" in `design.md`.
  - The onboarding build plan is now "Build plan" at the end of `onboarding.md`.
  - `versions.css` is now inside `versions.js`.
- **Kept as two files per screen:** the screen (`home-screen.html`) and its versions panel (`home.html`). The panel shows the screen file, and every saved version is a copy of it.
- **The folder now holds 4 docs:** `CLAUDE.md`, `design.md`, `onboarding.md` and `visual style.md`.

## New: plink.html

**Open this file first.** Its dropdown switches between onboarding versions, home versions, and the complete app flow (splash to home). The dropdown and its open list use the design system in Chrome; other browsers show their own list.

## Onboarding now goes into home (onboarding version 22)

- **Continue after point 4** moves the jar into the real home screen, with the person's own things, ₹0 saved, 0 today, and "Coins you save today arrive tomorrow morning."
- **Paying cash** works there too.
- "Home" is now a step in onboarding's Step picker.
- **Bug fixed:** Continue on point 4 tried to drop the coins a second time and broke. That bug was already there before this session.

## Cash payments, redesigned (your design)

- **Home** shows "Paid cash", then each thing's coin, with no amount.
- **A thing with one price:** tapping its coin logs one at once and shows the nudge with Undo.
- **Several prices:** the coin opens a sheet from the bottom, "How much did you pay in cash?", with a chip for each price.
  - Each tap adds one ("₹15 × 2"), and − takes one back.
  - Nothing is saved until Update, which logs it all and shows the nudge with Undo for the lot.
  - Tapping outside, ×, or Escape closes it without saving.
- **Later fixes:** the sheet stays up while you count instead of rising again (version 10), and a tapped price pops a little (version 11).
- **Example data:** Coke in the home example now comes at ₹10, ₹15, ₹20 and ₹40 (version 9), so the sheet can be seen with three things.

## Home changes from your comments

- **Version 12:** took out "spent this month" beside "saved so far".
- **Version 13:** added a small "Today" label above today's counts.

## Decided for later

- **After the app is final: an .apk for your own phone.** It isn't for a store, only for testing and to show recruiters.
- **How it would read payments:** payment app notifications first, with bank SMS as a backup. Banks are reported to stop SMS for UPI payments up to ₹500 from January 2027.
- **Still to decide:** wrap the prototype (Capacitor with a native Kotlin part, which I recommended) or rebuild it natively. This is in `CLAUDE.md`, "Next", step 5.

## Still open

- **Design the bigger jar.** You asked to be reminded; this is in "To do: the bigger jar" in `design.md`.
- **When home and onboarding are final:** move the new parts into the design system page:
  - alert card, tag, nudge card and morning message
  - cash sheet and "Today" label
- **Screens not designed yet:**
  - today's list
  - changing things
  - "Missed any?"
  - the month-end look back
- **Not tested yet:**
  - three things that all have several prices
  - 1 a day
  - keyboard only and screen readers on the cash sheet
  - how the price pop feels at full speed
