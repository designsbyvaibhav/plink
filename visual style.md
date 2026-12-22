# Plink: visual style

20 December 2026, from your four references (saved in `references/`). **You said** is your direction, **I see** is what's in the screenshots, and **Proposed** is my suggestion and still open.

The finished values are in `design-system.css`, shown in `design-system.html`. If this file differs, those win.

## You said

- The **feeling** of Headspace
- The way **Ahead** uses illustrations
- The **fun, Duolingo-like vibe** of the alligator screens (Likelingo)
- **The jar has a face.** It is the app's character; there's no separate mascot.
- **Main colour: sunrise.** Warm peach with burnt orange. Lilac, sky, mint, butter and plum, and dusk were considered.
- **Background: a sunrise sky** behind the jar.
- **Jar shape: tall, with a screw lid.** Round with a cork and wide with a domed lid were considered.
- **The face is drawn on the glass, in a clear space at the top.** Coins always stop below it, so nothing covers the face. Drawings: https://claude.ai/artifact/WPGGctqZKy2rj4vJcgwy7L (board E). Over the coins, on a label, on the lid, on a sticker and big eyes were considered.
- **The jar has four moods,** drawn on the "Moods" board of the same canvas. It reacts to saving, never to spending.
  - **Resting:** eyes closed, small smile. Most of the day, and after any day with no savings.
  - **Coins waiting:** eyes open, looking at the coins beside it. Each morning until they're dropped in.
  - **Dropping in:** lid off, laughing as the coins fall.
  - **Full:** biggest smile, lid lifting off. When the coins reach the dotted line under the face.
- **Coins carry plain shapes, not pictures.** They work for anything the user types in, and keep the jar private. In order of adding: plum with a bar, yellow with a square, teal with a drop. Size follows price.
- **Font: Grandstander,** for everything from big numbers to small text, as shown on card 5 of "The fonts in the Spend Watch look" board. Nunito, Baloo 2, Figtree, Fredoka, M PLUS Rounded, Madimi One and SN Pro were considered.
- **Text sizes: "Bold".** Calm (smaller) and Loud (bigger) were considered; in Loud, ₹1,64,250 doesn't fit on one line.

  | Use | Size | Weight |
  |---|---|---|
  | Big number | 72 | 800 |
  | Heading | 28 | 800 |
  | Button and card title | 20 | 700 |
  | Text | 16 | 500, or 700 to stand out |

  Text was 17 and Small was 15 at first; you merged them into one size, 16.
- **Spacing, corners and buttons: "Pillowy".** Snug (tighter) and Roomy (in between) were considered.

  | Part | Size |
  |---|---|
  | Screen edge | 28 |
  | Gap inside a group | 16 |
  | Gap between groups | 32 |
  | Card corner, card padding | 32, 22 |
  | Main button | 64 tall, full width, fully round, with a 6 darker bottom edge |
  | Small buttons | 44 tall, fully round, soft peach |
- **Exact shades: "Sunny".** Soft (paler) and Rosy (pinker) were considered. The full list is under "Shades" below.
- **Home screen: the jar, then the money saved.** The jar is the biggest picture and the amount saved is the biggest text, straight below it. Today's count is smaller. Today's count as the biggest text was tried first and dropped.
- **Home screen layout: B's big jar with C's details below** (`home.html`). Top to bottom: the big jar in the sky, a cream sheet with round top corners, the money saved (this month's spend beside it was taken out on 21 December 2026), a white card with today's count and tally marks for each thing, then the cash buttons. A (Hilltop), B (Close up) and C (Windowsill) were the earlier options; their file was removed on 21 December 2026.
- **Screen size: iPhone 15 Pro Max,** 430 × 932 (`home.html`). The three earlier options stay at 390 × 844.
- **Amounts use the ₹ sign:** ₹75, not "Rs 75". No space after it.

## I see

Everything learned from the four screenshots in `references/`, written down on 20 December 2026. **Read this instead of opening the images.** Open one only if a new image is added or the user asks. Shades are judged by eye.

### Headspace: Today screen (`headspace-today.webp`)

- **Sky:** a shallow strip along the top, about an eighth of the screen. Blue fading to pale green, with pink and white clouds at both edges and see-through round ones behind.
- **Curve:** white ground rises into the sky as one wide, gentle arch, highest in the middle.
- **Layout:** left-aligned on white, with one clear margin and big gaps between sections. A bold heading, then its cards.
- **Cards:** warm off-white on white, very round corners, no outline and almost no shadow. One colourful card leads (yellow, with a cropped orange sun); the rest are plain one-line rows.
- **The face:** closed curved eyes and a wide smile in a thick dark line. It is cropped by the card edge and still reads.
- **Buttons:** off-white pills with a small dark icon and bold text.
- **Path:** a dotted line joins the day's three items; the current one is a filled orange dot.
- **Illustrations:** flat shapes with two or three tones each. Orange and yellow for day, deep purple and blue with glowing dots for night.
- **Type:** friendly rounded sans. Bold near-black headings, lighter grey details.
- **Tab bar:** a floating white pill with a soft shadow. We have no tabs.

### Headspace: Ebb screen (`headspace-ebb.png`)

- **Sky:** fills the whole screen: dusty pink at the top, through peach, to warm orange-gold. Blurry clouds at the edges.
- **Character:** one huge, slightly uneven circle, about three quarters of the screen's width, in the upper half. Orange with soft pink and gold glows inside.
- **The face:** only two small closed eyes, set high on the shape. Very little is needed for it to feel calm.
- **Below it:** lots of empty sky, then cards, then a pale see-through sheet rising from the bottom with the controls.
- **Top corners:** a round, half see-through "..." button.

### Ahead (`ahead-breath.webp`)

- **Space:** one small illustration in the middle of an empty screen, about a third of the width. Everything else is blank.
- **Colour:** pale lilac background, with the ghost only slightly darker. The orange and yellow sun is the single accent.
- **Character:** a rounded block with a scalloped bottom edge in a darker tone. Tiny closed eyes, dot nose and short smile, all close together and high up.
- **Floating:** a short pale bar underneath acts as its shadow.
- **Props:** one cloud and one sun partly behind a cloud, small and completely flat.
- **Text:** one short line, medium weight, close under the drawing.

### Likelingo alligator (`likelingo-alligator.webp`, three screens)

- **Character:** fills most of the screen, cropped at the edges. Big round eyes, a wink, raised eyebrows, wide open laugh. Emotion is readable at a glance.
- **Scene:** teal sky, chunky clouds at both edges, hills, trees and plants in flat layers with one shadow tone.
- **Bottom sheet:** white with round top corners, overlapping the character. It holds the one main button in the middle with a small square button on each side.
- **Main button:** bright, full, white capital letters, and a darker strip along the bottom that makes it look pressable. The way out is plain coloured text below it.
- **Celebration screen:** the alligator jumps with arms out and a white sticker outline, with a few small diamonds around it. Puffy clouds divide the dark sky from the white page.
- **Picking things:** picture tiles with round corners, a thin grey edge and a thicker bottom edge. The chosen one gets a green outline and a pale green fill.
- **Type:** heavy, rounded and centred headings, with one word in a gradient.

### What we take from each

| From | We use | We leave |
|---|---|---|
| Headspace Today | The curved ground, off-white cards, soft pills | Tabs, long feeds, the blue sky |
| Headspace Ebb | A full sunrise sky, one big calm character, closed eyes, round "..." button | The round sun |
| Ahead | Empty space, a tiny face set high, one short line | The very small character |
| Likelingo | Pressable main button, sheet overlapping the character, the big laugh when coins drop | Capital letters, crowded scenes, staying loud at rest |

## What they share

- A character with a face
- Flat or softly shaded illustration, with no photos or realistic 3D
- Rounded shapes everywhere
- Clouds and skies as simple backdrops
- One clear thing to look at on each screen

## Where they pull apart

Headspace and Ahead are quiet. Likelingo is loud.

**Proposed: calm most of the time, playful when something happens.** The app opens several times a day and talks about a habit people may feel touchy about, so the resting state should be gentle. The fun is saved for coins dropping, the jar filling up and the lid coming off.

## Proposed for our app

- **Layout:** one main thing per screen, with plenty of empty space. On the home screen, that's the jar with the money saved below it.
- **Colour:** peach and cream backgrounds, burnt orange for main buttons, and touches of pink and yellow. No red for "over".
- **Coin key:** the home screen shows each coin beside its name.
- **Keeping clear of Headspace:** lean towards peach and pink more than bright orange, and never use a round sun with a face.
- **The sky:** peach to pink with a few soft clouds. The jar sits on a soft curve, with cream below for the numbers. The sky follows the time of day: peach in the morning, warmer in the afternoon, dusky at night.
- **Light only.** No separate dark mode in the prototype; the dusky night sky covers that mood.
- **Illustration:** flat, simple shapes with soft gradients, like Headspace and Ahead.
- **The jar:** illustrated glass, with a clear outline, a soft highlight and the coins easy to see. Not realistic.
- **Buttons:** chunky and pressable, like Likelingo, for main actions such as "Drop them in". Soft pills for everything else.
- **Cards:** warm off-white, very round corners, light or no shadow.
- **Type:** a friendly, slightly rounded sans. Big, bold numbers, because the numbers are the point. The font is Grandstander.
- **Motion:** slow and soft at rest, bouncy when coins drop.


## Avoid

- Looking like a bank or a finance dashboard
- Looking like a health or quit-smoking app
- Copying Headspace's sun, Ahead's ghost or Likelingo's alligator
- A character that ever looks sad, worried or disappointed

## Open questions

None left in the visual direction.

## Typography and spacing: done

All decided (see "You said"). Grandstander is free on Google Fonts.

**Proposed:**

- With two or three things on the home screen, their counts sit side by side in smaller text. Exact size to be set when the screen is made.
- Grandstander sits a little high in its line, so buttons get about 4 extra on top to look centred.

## Shades

The "Sunny" set you chose. All text on them passes the usual readability level (4.5 to 1). The earlier boards still show the older, paler shades.

| Use | Shade |
|---|---|
| Morning sky, top to bottom | `#FFB3A3` to `#FFDC9E` |
| Cream ground | `#FFF9EA` |
| Cards | `#FFFFFF` |
| Dark text and face | `#4A2233` |
| Softer text | `#6B3A2A` |
| Main button, with darker bottom edge | `#C4480C`, `#8C3005` |
| Text on the main button | `#FFFFFF` |
| Small buttons | `#FFE0B5` |
| Lid, top to bottom, and its ridges | `#FF8A3D` to `#E0601A`, `#B04508` |
| Glass outline | `#B85A1E` |
| Cheeks | `#FF9E93` |
| Plum, yellow and teal coins | `#7A3B69`, `#F4C03F`, `#2A9C96` |

**Proposed, for the sky that follows the time of day** (not drawn yet):

| Time | Sky, top to bottom | Heading on it |
|---|---|---|
| Afternoon | `#FF9F7D` to `#FFD08A` | `#4A2233` |
| Night | `#4A2E5C` to `#934F68` | `#FFF9EA` |

## Drawings

- Canvas: https://claude.ai/artifact/WPGGctqZKy2rj4vJcgwy7L (face variations, moods, three fonts, five more fonts, fonts in the Spend Watch look, text sizes, spacing, shades, how the jar works)
