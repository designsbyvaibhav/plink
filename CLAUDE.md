# Plink

The app and its jar are both called Plink. It was "Spend Watch" at first: the folder, older versions and canvas boards still say so. Never add chance or prizes (see "The name" in `design.md`).

Clickable web prototype, shown as a phone screen, of an Android app. People pick up to 3 things they buy daily without thinking, see the real monthly cost, get a nudge after each purchase, and drop yesterday's savings as coins into a jar with a face.

## Files

- `design.md`: flows, rules, how the jar works ("The jar"), background research, order of work.
- `onboarding.md`: splash screen to home, and its build plan at the end. Beats `design.md` for setup and prices.
- `visual style.md`: look, font, sizes, spacing, shades.
- `rules.js`: all sums and payment logic. Screens must use it. Check with `node rules.test.js`.
- [Canvas](https://claude.ai/artifact/WPGGctqZKy2rj4vJcgwy7L): the design boards. The scripts that drew them were removed on 21 December 2026.
- `references/`: inspiration. Don't reopen the images; what they teach is written in `visual style.md` under "I see".
- `design-system.css`: colours, text sizes, spacing and the look of every part. Screens must use it, with no colours of their own.
- `parts.js`: draws the jar, coins and every part of the screens, from `rules.js`. Also holds the example data.
- `design-system.html`: shows all of the above in use. Add new parts here.
- `home-screen.html`: the home screen: B's big jar with C's details below, and yesterday's recap in the morning. Needs the three shared files beside it.
- `home.html`: open this one. Shows `home-screen.html` with its versions in a panel on the left, and holds the list of versions.
- `onboarding.html`, `onboarding-screen.html`: onboarding, one file with one jar throughout: the splash, the four questions with a jar that reacts, the monthly number, "How it works" (four points, with the permission asks), then home with the person's own things.
- `index.html` (was `plink.html`): open this one first. A dropdown switches between onboarding versions, home versions, and the complete app flow (`onboarding-screen.html`, splash to home).
- `app.html`: the app alone, for opening on a phone: opens `onboarding-screen.html?app`, which hides everything outside the screen and fits it to the phone (`fit()`, sizes in `SCREEN` in `parts.js`), with the phone's own keyboard. On a computer it shows the screen in a phone frame.
- `versions.js`, `versions-play.js`: the panel (with its own styles), and the animation of what changed. Shared by all screens.
- `versions/`: frozen copies of older versions. Never edit them.

## Principles

- Reminding is the product. Cut down, not quit.
- Facts, not scolding: no red, no sad jar, no targets.
- Calm at rest, playful when coins drop.
- Plain HTML and JavaScript. Amounts as ₹75.

## Next

1. Home screen: jar biggest, money saved as the main number, today's count second (`home-screen.html`, the user is still refining it)
2. Design system made from it, for all other screens: **made** (`design-system.html`)
3. Onboarding flow: designed and **built**, into home (`onboarding.md`)
4. **The bigger jar: later** (decided 28 December 2026). The user was reminded and wants to finish the rest of the app first. Remind them again once it is. A jar breaks past 100 coins and its coins move into the new one: see "To do: the bigger jar" in `design.md`.
5. **After the app is final: an .apk for the user's own phone** (decided 21 December 2026). Not for a store: to test, and to show recruiters. Offline, no bank connection: read payment app notifications first, bank SMS as a fallback (sideloaded, so SMS permission is fine, but banks are reported to stop SMS for UPI up to ₹500 from January 2027). Still to decide: wrap the prototype (Capacitor, with a native Kotlin part for reading payments; Claude's recommendation) or rebuild natively in Kotlin and Compose.

## Making screens

- **Before making a screen, always check the design system first:** `design-system.html` for what exists and how to use it, `design-system.css` and `parts.js` for the code. Reuse what's there before making anything new.
- **When the user says a screen is final, add what's new or changed to the design system:** styles to `design-system.css`, drawings and parts to `parts.js`, and an example with when to use it to `design-system.html`. Take anything now designed off its "Not designed yet" list, then check that the earlier screens still look right.

## Versions (the user wants this on every screen)

- Every screen is two files: `name-screen.html` (the screen, root element marked `data-screen`, loads `versions-play.js`) and `name.html` (the panel, copied from `home.html`).
- **For each iteration the user asks for:** 1. run `sh save-version.sh name` **before** changing anything, including shared files; 2. make the change; 3. add a line to the list in `name.html`: a short title, what changed, and the `state` where it can be seen.
- **After every new version, update the hosted page without asking** (the user said so): [home](https://claude.ai/artifact/LmgwNWkJBKRw1u2fmGEAq3), [onboarding](https://claude.ai/artifact/MVRA38hspb36FZXaszFzZ1). Send `home.html` (or `onboarding.html`) as `index.html`, every changed file, and the new `versions/home/N/` folder, at the same paths as here.
- Clicking a version plays the change from the one before it.

## Working with the user

Plain, short messages. One question at a time, with options and a recommendation. Save decisions to the files, separate from proposals. Don't start screens until they say so.
