# AWS SBG at Murdoch University – Dubai Campus: design guide

This is the reference for the website and the Builder Passport (e-passport) app. It records the brand rules, the visual system, every component, and the decisions made along the way. Read it before changing any page.

- Code: `cloud-passport/` (React 19, Vite 8, react-router 7, AWS Amplify).
- Brand source files: `~/Desktop/SBG/new-sbg-assets/` (its README has the official palette and folder guide). `old-sbg-assets/` is the old branding: don't use it.

---

## 1. Brand rules

| Rule | Detail |
|---|---|
| Long name | **AWS Student Builder Group at Murdoch University – Dubai Campus** |
| Short name | **AWS SBG at Murdoch University – Dubai Campus** |
| Never | Use "AWS" on its own for us. We are a student community, not AWS employees. |
| Dash | The name uses an en dash with spaces: `University – Dubai`. |
| Event name | The GITEX game is **AWS Youth Feud**, not "Family Feud" (our own campus event in Sept 2026 was "AWS Family Feud: The Team Challenge", and that title stays on the events page). |
| Attribution | Commits and PRs never carry a Claude co-author line. Commit as `wadiqabaig`. |
| Originality | The redesign took loose inspiration from awssbgcust.page, but the user rejected a version that looked too close. **Do not copy their layout, sections or ideas.** Our look is the light, rounded "builder's playground" described below. |

### Official palette (from the brand sheet)

| Bright (tiles) | HEX | Deep (checker pairs) | HEX |
|---|---|---|---|
| Orange | `#FF6200` | Rust | `#A6360D` |
| Green | `#6EE750` | Olive | `#3B4400` |
| Blue | `#0578FF` | Navy | `#013357` |
| Purple | `#B052FF` | Deep Purple | `#580E98` |
| Pink | `#FF4D8B` | Maroon | `#8F0A3E` |
| Black (brand background) | `#000000` | White | `#FFFFFF` |
| Grid Grey (thin lines) | `#656871` | | |

The orange in the AWS smile is also `#FF6200`. These exact values live in `src/data/site.js` as `BRAND` and are used for the e-passport tab dots, the icon tiles and the LinkedIn badge.

### Web-tuned palette (website CSS)

On a light page some bright colours are too pale for text and accents, so `src/styles/sbg.css` uses slightly deeper versions for **solid UI colour only**. Brand tiles and images still use the official colours.

| Token | Value | Why |
|---|---|---|
| `--orange` | `#FF6200` | Same as brand |
| `--green` | `#3FBF2A` | `#6EE750` is unreadable on white |
| `--blue` | `#0578FF` | Same as brand |
| `--purple` | `#9B3BF0` | Slightly deeper |
| `--pink` | `#F2387A` | Slightly deeper |

---

## 2. Brand assets and where they live in the app

| Asset | Source in `new-sbg-assets/` | Used in app as |
|---|---|---|
| SBG banner (AWS logo + checker + "Student Builder Groups / Murdoch University Dubai Campus") | `01-logos/sbg-banner/` | `public/brand/sbg-banner-light.png` (light mode), `sbg-banner-dark.png` (dark mode and on dark bands/footer) |
| Square profile logo (white) | `01-logos/profile-picture-white-1200x1200.png` | `public/brand/sbg-checker.png`: the e-passport tab headers, badge tiles, general "logo chip" |
| Checker mark (vector) | | `public/brand/sbg-mark.svg`: the `<Checker>` component on paper cards and the passport panel |
| AWS logo for dark backgrounds | `01-logos/aws/` | `public/brand/aws-logo-dark-bg.svg` |
| 12 icons × 5 colours = 60 tiles | `02-icons/svg/tiles` | `public/brand/icons/<icon>-<color>.svg`, built with `tileSrc(icon, color)` |
| Font | `06-fonts/Amazon Ember Duospace.ttf` | `public/fonts/AmazonEmberDuospace.ttf` |
| Team photos | `07-team-photos/*.JPG` | `public/team-pictures/<firstname>.jpg` (800×1000, portrait 4:5) and `team.jpg` (group shot) |
| Event photos | `events/<event>/` | `public/event/<event-id>/<event-id>-N.jpg` (1400 px wide JPG) |
| Social covers | `04-social-media/` | LinkedIn/Meetup covers (3024×512 and 3168×792) and profile pictures (1200×1200); not used in the app |

**Icon names (12):** link, connect, nodes, mirror, arc, half-circle, ring, loops, prism, dot, trio, spark.
**Tile colours (5):** orange, green, blue, purple, pink.

The logo shown depends on the theme: `theme === 'dark' ? sbg-banner-dark.png : sbg-banner-light.png`. This is used in the navbar and in the e-passport top bar.

---

## 3. The look: "builder's playground"

The site should feel bright, friendly and hands-on, like building with blocks:

- A warm off-white page (`#F6F3EE`) with a faint dot grid, never pure white.
- Everything is **rounded**: pills (999px) for buttons, labels, tags and the navbar, and 14–36px radii for cards and panels.
- **Colour comes from soft tints** (`--t-*`) behind cards and stats. Solid brand colours are kept for small accents.
- Headings use the monospace **Amazon Ember Duospace**. Body text is **Inter**/system sans.
- Brand icon tiles appear as playful "blocks": stacked, floating, tucked into card corners.
- Dark ink (`#131A2A`) is used instead of black for text, primary buttons and dark bands.
- A full dark mode exists with the same layout.

### Tokens (`.sbg` in `src/styles/sbg.css`)

| Token | Light | Dark (`.sbg.is-dark`) | Use |
|---|---|---|---|
| `--bg` | `#F6F3EE` | `#0D1220` | Page background |
| `--paper` | `#FFFFFF` | `#161D2D` | Cards, panels, inputs |
| `--ink` | `#131A2A` | `#EEF1F7` | Text, primary button background |
| `--ink-2` | `#1E2638` | `#FFFFFF` | Primary button hover |
| `--muted` | `#5B6272` | `#9CA5B8` | Secondary text |
| `--line` | `#E6E0D6` | `#273046` | Borders |
| `--t-orange` | `#FFE7D6` | `#3A2416` | Tint |
| `--t-green` | `#E2F8DA` | `#17301C` | Tint |
| `--t-blue` | `#DDEBFF` | `#142843` | Tint |
| `--t-purple` | `#F0E3FF` | `#281C42` | Tint |
| `--t-pink` | `#FFE1EC` | `#3A1A29` | Tint |
| `--hl` | `#FFD2B3` | `rgba(255,98,0,.32)` | Highlighter behind accent words |
| `--on-ink` | `#FFFFFF` | `#0D1220` | Text on an ink button |
| `--night` / `--night-2` | `#131A2A` / `#1E2638` | `#1A2236` / `#222B41` | CTA band, footer (dark in both themes) |
| `--glass` | `rgba(255,255,255,.88)` | `rgba(22,29,45,.85)` | Navbar, hints, captions (with blur 14px) |
| `--dot` | `rgba(19,26,42,.14)` | `rgba(255,255,255,.12)` | Dot-grid colour |
| `--dash` | `rgba(19,26,42,.15)` | `rgba(255,255,255,.16)` | Dashed dividers |
| `--shadow` | soft 2-layer | darker | Default lift |
| `--shadow-lg` | bigger 2-layer | darker | Hover and floating cards |
| `--max` | `1200px` | | Content width |
| `--pad` | `clamp(18px, 4vw, 40px)` | | Side padding |
| `--nav` | `80px` (64px under 600px) | | Navbar height |
| `--r` | `24px` | | Default card radius |
| `--display` | `'Amazon Ember Duospace', ui-monospace, …` | | Headings, labels, buttons |
| `--body` | `'Inter', system-ui, …` | | Body text |

**Rule:** never hard-code colours in new website code. Use the tokens so dark mode keeps working. The only fixed-colour exceptions are the LinkedIn badge (section 8) and anything on the always-dark band and footer.

### Type scale

| Class | Size | Notes |
|---|---|---|
| `.sbg-h1` | `clamp(38px, 6vw, 76px)`, line 1.06, tracking -0.035em | One per page, in the hero |
| `.sbg-h2` | `clamp(28px, 4vw, 50px)`, line 1.1 | Section titles |
| `.sbg-h3` | `clamp(19px, 1.8vw, 22px)` | Card titles |
| `.sbg-lead` | `clamp(16px, 1.3vw, 18px)`, muted, max 540px | Intro paragraph |
| `.sbg-small` | 14px | |
| `.sbg-accent` | inside h1/h2 | Ink text with an orange **highlighter stripe** (`--hl`) behind the lower half. Outside headings it is plain orange text. |

All heading weights are 400. The monospace face carries the personality, so bold isn't needed.

**Headline pattern:** a short plain line, then an accent phrase on a new line.
- Home: "Learn cloud. / **Build it block by block.**"
- Events: "Event log. / **Built one session at a time.**"
- Learning Hub: "From zero / **to certified.**"
- Team: "The builders / **behind the blocks.**"
- Contact: "Got a question? / **Ping us.**"
- Passport: "Claim your / **Builder Passport.**"

---

## 4. Layout

- Root wrapper: `<div className="sbg [is-dark]">`. All website CSS is scoped under `.sbg`, so the old e-passport styles never clash.
- `.sbg-wrap`: max 1200px, centred.
- `.sbg-section .sbg-wrap`: vertical padding `clamp(48px, 7vw, 96px)`.
- `.sbg-main` leaves room for the fixed navbar (`--nav + 28px`).
- Grids: `.sbg-grid--2/3/4`. 3 and 4 columns drop to 2 under 900px, and everything drops to 1 under 600px (except the stat grid, which stays at 2).
- `.sbg-split`: two equal columns, stacked under 900px.
- Breakpoints used: **1100px** (navbar becomes a burger), **900px** (hero and grids stack), **800px** (footer), **700px** (event cards stack), **600px** (mobile sizes), **520px** (e-passport top bar).

### Section rhythm on every page

1. **Hero**: two columns, copy on the left, a themed visual "stage" on the right.
2. One or more **content sections**, each opening with a centred `.sbg-head` (label, h2, lead).
3. A dark **CTA band** with a block-stack animation (most pages).
4. The **footer**.

---

## 5. Components

Shared React helpers are in `src/components/sbg/ui.jsx`. Site content is in `src/data/site.js`.

### Navbar (`components/Navbar.jsx`)
- A floating **glass pill** 14px from the top, 80px tall, with a blurred background, border and soft shadow.
- Left: the SBG banner, 50px tall (36px on mobile; the user asked for a bigger banner).
- Centre: links (Home, Events, Learning Hub, Team, Contact). Monospace 13px pills, muted until hovered. The active link gets a `--t-orange` background.
- Right: the theme toggle (round 46px button, ☾ / ☀, rotates on hover), then the **"Join the group →"** primary button, which goes to `/passport-gateway`.
- Under 1100px the links and CTA hide and a round burger button opens a drop-down **drawer** card.

### Label (`<Label>`): the eyebrow above headings
A pill with a white background and border, monospace 12px, and **two small squares (orange + blue)** drawn before the text. Examples: "What we do", "Event log", "Leadership team".

### Buttons
- `.sbg-btn`: a pill with a 1.5px ink border on paper, monospace 14px. It lifts 2px and gains a big shadow on hover.
- `.sbg-btn--primary`: an ink background with `--on-ink` text.
- `<Arrow />` (→) slides 3px right on hover.
- On the dark band: transparent with a white border, and `.sbg-btn--dark` is solid white.

### Tile and Checker
- `<Tile icon color size>`: a brand icon tile with a 14px radius.
- `<Checker size>`: the SBG checker mark.

### Cards
- `.sbg-card`: paper background, border, 24px radius. Lifts 4px with a big shadow on hover.
- `.sbg-card__num`: a pill number (01, 02…) whose tint **cycles orange → blue → pink → green → purple** through a grid.
- `.sbg-link`: blue monospace text link.

### Stats (`.sbg-stat`)
Big monospace numbers (`clamp(34px, 4.6vw, 54px)`) on tinted tiles cycling orange → blue → green → pink. The data comes from `STATS` in `site.js`: Meetup members (89), events run (counted), attendees (summed from events), and the Meetup rating (4.8).

### Terminal (`.sbg-terminal`)
A card with a green-tinted title bar showing three small coloured squares, like window buttons. Each line gets a ✓ chip in green. `p.sbg-accent` lines get an orange → chip and bold text. Used on Home ("Ready to build? You're in the right place.").

### List (`.sbg-list`)
A bordered card with rows split by lines, label on the left and value on the right. Used for contact details, certification costs and similar.

### Event card (`.sbg-event`)
- Two columns: a **date stub** (150px, big monospace day number, "MON YEAR · DAY") on a tint that cycles orange/blue/pink/green, divided from the body by a **dashed line** like a ticket stub.
- The body holds the title, an icon tile, tags (`.sbg-tag` pills), meta (place, time, attendees) and a **photo grid** (4 columns, 2 on mobile, 4:3 thumbnails that zoom slightly on hover and link to the full image).
- Optional links: Instagram reel and partner page.
- On mobile the stub sits on top and the divider becomes horizontal.

### Team card (`.sbg-member`)
- A paper card holding a 4:5 photo on a tint (cycling orange/green/blue/pink/purple) with the member's own brand tile in the bottom-right corner of the photo.
- Hover: lifts and tilts slightly (`rotate(-.6deg)`), and the photo zooms 4%.
- Below the photo: the name and a role pill.
- Photos must be cropped so **faces sit in the same place**. Wadiqa's photo was re-cropped because she wasn't centred like the others.

### AWS Builder Center invite (`components/sbg/BuilderCenter.jsx`, `.sbg-bc`)
A dotted orange-tint box: label, h2 "Join the wider / **builder community.**", short lead and an ink "Join AWS Builder Center ↗" button on the left. On the right is a white QR card (`public/brand/builder-center-qr.png`, tilted 3°, straightens on hover) with a "Scan to join" caption and a connect-orange tile. The QR card stays white in dark mode so it scans. Used on the **Learning Hub** (before the CTA band) and **Contact** (after Channels). The footer "Say hi" list links to it too, and the e-passport **Guide** tab has a smaller blue-tint version. The link is `LINKS.builderCenter` (Wadiqa's invite: `https://builder.aws.com?inviteId=2541afbc-20c8-4711-837b-fcc91d3babc9`). The QR source is `new-sbg-assets/wadiqa09-invite-qr-code.png`.

### Panel (`.sbg-panel`)
A big paper card with a 28px radius and a large shadow. Used for the passport preview.

### CTA band (`.sbg-band`)
A rounded **night-coloured** card (36px radius) inside the page: copy on the left, and on the right a dotted dark "stage" with a block-stack animation. The accent stripe here is semi-transparent orange. Its label and buttons switch to white-on-dark styles.

### Footer (`components/Footer.jsx`)
- Night background with a **40px rounded top**.
- Top row: a big CTA headline with a white button.
- Then the dark banner and blurb, a "Pages" column and a "Say hi" column.
- A bottom bar with the copyright. Links turn peach (`#FFB27F`) on hover.

---

## 6. Hero visuals (one theme per page)

Each page hero has a different right-hand "stage" (a rounded 32px box on a tint with a dot grid) that **tells you what the page is about**:

| Page | Stage tint | Visual |
|---|---|---|
| Home | purple | **Block stack**: 18 brand tiles fall, stack and get moved by a "crane". Visitors can drag them. Hint: "Psst, you can drag the blocks". |
| Events | orange | **Polaroid collage** (`.sbg-polaroids`): three event photos as tilted polaroids (white frame, caption with short name and a date pill in the event's tint), bobbing gently. Hovering brings one to the front and pauses it. A dark sticker reads "N events · N builders". The user explicitly said this one should look like **events, not certificates**. |
| Learning Hub | green | **Two certificate cards** (`<PaperCards>`): overlapping, tilted, floating paper cards with a dashed inner border, faint diagonal hatching, level pill, checker logo, title, "name" line and icon tile. |
| Team | — | **The real group photo** (`.sbg-groupshot`, 3:2, 32px radius, glass caption). The user asked for the team picture here, not blocks. |
| Contact | blue | **Message cards** (`<PaperCards>` again): a "New message" card with a chat bubble from a curious student, and a reply card (`.sbg-bubble--me`, green tint) from the team. |
| Passport gateway | blue | A **passport preview panel** (`.sbg-panel`) with a label, checker and sample member details. |

`.sbg-hero--page` is the layout for inner pages: copy column 1.15fr, shorter stage.

---

## 7. Motion

All motion is gentle and is **switched off for `prefers-reduced-motion`**.

| Effect | Where | How |
|---|---|---|
| **Space blocks** | Behind every website page and the e-passport | `components/sbg/SpaceBlocks.jsx`: 8 brand tiles (38–64px) drift slowly downward over 46–66 seconds with a little sway and rotation, at 18% opacity (24% in dark mode, 13% on mobile with every second tile hidden). Fixed position, no pointer events, pure CSS (`@keyframes sbg-drift`). The user asked for "slow motion dropping like they are in space" at lower density. |
| **Block stack** | Home hero and the CTA bands | `components/sbg/BlockStack.jsx`: canvas-free DOM physics. Tiles fall with gravity (2800px/s²), squash on landing and stack in columns. A "crane" lifts a top block every ~1.7s and drops it elsewhere. Visitors can drag blocks. About every 6th block is the checker. Props: `count`, `minSize`, `maxSize`, `perRow`, `craneEvery`, `hint`, `icons`, `colors`, `checkerEvery`. Bands use `count={9–10}`, `maxSize={60–64}`, `perRow={6}`, `colors={['green','blue','purple','pink']}`, `craneEvery={2200}`, `hint=""`. |
| **Scroll reveal** | Cards, heads, stats | `.sbg-reveal` fades up 18px over 0.6s when `useReveal()` (`hooks/useReveal.js`) adds `.is-in`. |
| Floating paper cards | Hub and Contact heroes | 6s ease-in-out float |
| Bobbing polaroids | Events hero | 7–9s bob |
| Hover lifts | Buttons, cards, members, tabs | translateY(-1 to -4px) plus shadow |
| Theme toggle | Navbar and e-passport | rotates -15° on hover; page colours fade over 0.3s |

---

## 8. Dark mode

- `hooks/useTheme.js` returns `{ theme, toggleTheme, themeClass }`.
- The choice is saved in `localStorage['sbg-theme']`. On a first visit it follows the device setting (`prefers-color-scheme`).
- The website (`PublicLayout`) and the e-passport (`EpShell`) share the same key, so the choice carries across both.
- `themeClass` is `' is-dark'` or `''`, appended to the `.sbg` root.
- Dark mode only swaps token values. The band and footer gain a thin border so they stand out from the dark page. Space blocks get a little brighter, and terminal ticks use the brand green `#6EE750`.

---

## 9. Website pages and content

Routes are in `src/App.jsx`. Page titles are set in `PublicLayout.jsx` (`TITLES`), in the form "Page · AWS SBG Murdoch Dubai".

| Route | Page | Sections |
|---|---|---|
| `/home` | `Home.jsx` | Hero (block stack); stats; "What we do" cards; "Who we are" with terminal; "The semester" journey steps (`.sbg-step` with a coloured bar); "Event log" preview; CTA band |
| `/events` | `Events.jsx` | Hero (polaroids); "Past events" list of event cards; CTA band ("Don't miss the next one") pointing to Meetup |
| `/learningHub` | `Hub.jsx` | Hero (certificates); "What is AWS?"; "The basics" (what is cloud); "The core pillars"; "What you can learn" (200+ building blocks); "Certifications" (levels and costs); "Roadmap"; CTA band ("Study with us") |
| `/team` | `Team.jsx` | Hero (group photo); "Leadership team" member grid |
| `/contact` | `Contact.jsx` | Hero (message cards); "Channels" cards (Meetup, Instagram, WhatsApp); "Base station" list with copy-to-clipboard email |
| `/passport-gateway` | `PassportGateway.jsx` | Hero (passport panel); "How it works"; CTA band ("Ready to begin?") going to `/epassport` |
| `/epassport` | `Auth.jsx` / `Dashboard.jsx` | The e-passport app (section 10) |

### Content rules
- **Only past events are listed, and cancelled events are never shown.** Upcoming events point to Meetup.
- Events are listed newest first, in `PAST_EVENTS` in `site.js`. Each entry has: `id, date, day, month, weekday, year, (time), title, place, summary, tags, attendees, icon, color, photos[], (reel), (partner)`.
- Current events:
  - AWS Family Feud (24 Sep 2026, 15 attendees)
  - AI Detective (9 Jul, 21)
  - From Laptops to the Cloud (9 Jun, 36)
  - CTF with Exploit3rs (3 Jun, 2:30–6:00 PM, Room 106, 1,000 AED prize pool, 21)
  - Launch Day (14 May, 18)
- Team (in `TEAM`, each with their own icon and colour):
  - Wadiqa Baig, Leader
  - Mohmedbilal Mohmedaslam Madrawala, Events & Logistics Manager
  - Muaaz Ahmed Syed, Technical Director
  - Mohammed Rayaan Parvarz Alam, Marketing Coordinator
  - Kamilla Devetiarova, Operations Coordinator
  - Yasmeen Zitawi, Internal Relations Lead
  - Mariyamma Abbas, Brand Experience Director
- Links are in `LINKS`: Meetup, Meetup events, Instagram (`murdochdubaislt`), WhatsApp group, the contact email and the AWS Builder Center invite.
- **Adding an event:**
  1. Resize photos to about 1400px wide JPG.
  2. Put them in `public/event/<id>/`.
  3. Add an entry at the top of `PAST_EVENTS`.

  Stats and counts update by themselves.
- **Adding a team member:**
  1. Add an 800×1000 JPG to `public/team-pictures/`, with the face placed like the others.
  2. Add an entry to `TEAM` with an unused icon/colour pair.

### Writing style
- Short, warm and plain. Write for students: "No experience needed, just curiosity."
- Sentence case. Monospace labels may use "·" as a separator.
- No buzzword filler. The user runs copy through a humanizer to keep it natural.

---

## 10. E-passport (Builder Passport app)

The e-passport keeps its own pages and logic. It was **re-skinned** to match the website rather than rebuilt.

### Shell (`components/EpShell.jsx` + `styles/epassport.css`)
- Root `<div className="sbg ep [is-dark]">`, so all website tokens and dark mode apply.
- The page is `--bg` with a 26px dot grid, with space blocks behind.
- Width is set per screen with the `width` prop: login 520, member dashboard 680, admin 1040.
- **Top bar**: a glass pill holding the theme banner (links home), then a bright **orange "← Website" button** (`.ep-top__home`, orange glow; only the arrow shows on mobile) and the theme toggle. The user asked for the back-to-website button to be more eye-catching.
- **Tabs** (`.ep-tab`): paper pills with a small coloured square before the label. The active tab is ink with `--on-ink` text. Extra actions use `ep-tab--plain` or `ep-tab--danger` (red "Log out").
- **Card** (`.ep-card`): holds each screen. Paper, 28px radius, big shadow.
- Footer line: "AWS SBG at Murdoch University – Dubai Campus · Builder Passport".

### Member tabs and colours (Dashboard)

| Tab | Colour |
|---|---|
| Identity | `#B052FF` |
| Network | `#0578FF` |
| Guide | `#6EE750` |
| Scanner | `#FF6200` |
| Stamps | `#FF4D8B` |
| Skills | `#0578FF` |
| Archive (only if a member has one) | `#9CA5B8` |

### Inner screens
- Screens still use inline styles. Their colours were swapped to tokens: `var(--paper)`, `var(--ink)`, `var(--muted)`, `var(--line)`, `var(--ep-line)`, `var(--night)`, `var(--t-*)` and the brand hexes.
- `epassport.css` then adds:
  - rounded corners: 12px on inputs and buttons, 14px on boxes, pills where `--ep-pill` is used
  - the monospace font on headings and controls
  - a blue focus ring
  - hover lift on buttons
  - rounded popups (22px)
- **Every tab header uses the new square logo** `/brand/sbg-checker.png` (26px, 6px radius), not the old "SBG chip".
- Auth uses `inputStyle`, `primaryBtnStyle` (ink) and popup styles that are token-based. The XP bar is `#6EE750`.
- Avatars: preset images in `public/avatars/pfp1–10.jpg`, or an upload (stored as a data URL in `avatar_url`).

### LinkedIn badge (Network tab, `Community.jsx`)
- A 440×260 card exported to PNG with `html2canvas` (`scale: 3, backgroundColor: null, useCORS: true`).
- **It always uses fixed light colours**, so the download looks the same in light and dark mode:
  - background `#F6F3EE`, border `#E6E0D6`, text `#131A2A`
  - font: Amazon Ember Duospace
- Layout:
  - Top: the light SBG banner with a dark "Builder Passport" pill.
  - Middle: a white row with the avatar and the name (21px), plus pills for major (`#E2F8DA`) and tier with icon (`#F0E3FF`). The avatar is a 62px rounded **background-image div**, because html2canvas crops `<img>` with object-fit badly.
  - Bottom: three tinted stat tiles. Total XP `#FFE7D6`, "Lvl N" `#DDEBFF`, "#rank of N builders" `#FFE1EC`.
  - A rotated 2×2 cluster of brand tiles (spark-orange, nodes-blue, checker, loops-green) peeks from the bottom-right corner.
- Above it: "Share your badge on LinkedIn" with a "PNG · ready to post" pill. Below it: an ink "Download badge for LinkedIn ↓" button.

### Tiers and levels
- Level = `floor(xp / 200) + 1`.
- Tiers: Explorer (levels 1–5), Builder (6+), Architect (13+), Master (20+). Icons are in `/icons/<tier>.svg`.
- On the leaderboard, medals (first/second/third.png) show only when a member has more than 0 XP and no search is active.

### Data loading rule
**Every list query must follow `nextToken`.** DynamoDB returns at most 1MB per page, and base64 avatars cut a page to about 27 users. Use `listAll(client, query, 'listX', variables)` from `src/utils/listAll.js`. This matters most for filtered queries, because a filter only checks the scanned page. Custom queries must accept `$limit`/`$nextToken` and return `nextToken`.

Users appear in the app only once they have a DynamoDB `User` record. That record is created on email confirmation, or when the member saves their passport. Cognito users without one won't show.

---

## 11. Posters and social (Canva)

- The GITEX YouthX 2026 posters for **AWS Youth Feud** were made in Canva:
  - a dark version and a light version (the user's own edits on the light version are the base)
  - a game-show poster version
  - a Google Form header added to the light design: https://www.canva.com/d/gO9Zdtj95cQXRQO
- Poster rules:
  - Keep the **original AWS SBG logo** style. The user rejected a redrawn logo.
  - Use the AWS and GITEX logos the user placed on slide 3.
  - Use the new palette and icon tiles.
  - The brand background is black `#000000` for dark designs. Light designs use the off-white page colour.
- Captions (WhatsApp, LinkedIn, other universities, the AWS Builder invite link) are short and human, with the link included, and always use the brand name rules above.

---

## 12. Accessibility and performance checklist

- `:focus-visible` gives a 3px blue outline. Keep it.
- Decorative images use `alt=""` and `aria-hidden`. Real photos get descriptive alt text (event name and date).
- Every animation has a reduced-motion fallback.
- Text on tints must use `--ink`, not a brand colour.
- Image sizes: event photos about 1400px wide and team photos 800×1000, both JPG. Don't commit multi-MB originals.
- The production build warns that a chunk is over 500kB. This is known, and code-splitting is a possible future task.

---

## 13. Workflow

- Repo: https://github.com/Fahadullah-dev/AWS-CC-WORK, cloned at `~/Desktop/SBG/AWS-CC-WORK-1`. Work on `main`.
- Use `/opt/homebrew/bin/git`, because `/usr/bin/git` is blocked until the Xcode licence is accepted. Commit with `git -c user.name="wadiqabaig" commit …` and no co-author line.
- Don't commit the root `amplify/` folder, the `.gitignore` change from `amplify pull`, or `cloud-passport/src/aws-exports.js`.
- Develop locally:
  ```bash
  cd cloud-passport && npm run dev
  ```
- Build:
  ```bash
  npm run build
  ```
- Deploy (manual Amplify Hosting, after pushing): run this from the repo root.
  ```bash
  amplify publish
  ```
  The Amplify source directory is `cloud-passport/src`.
- The old `website/` folder was deleted. Everything lives in `cloud-passport/`.

---

## 14. File map

```
cloud-passport/
  public/
    brand/            banners, checker png + svg, AWS logo, icons/<icon>-<color>.svg (60)
    fonts/            AmazonEmberDuospace.ttf
    event/<id>/       event photos
    team-pictures/    member photos + team.jpg
    avatars/          passport avatar presets
    icons/            tier icons, medals, track icons (e-passport)
  src/
    App.jsx           routes
    data/site.js      LINKS, NAME, BRAND, ICONS, TILE_COLORS, tileSrc, TEAM, PAST_EVENTS, STATS
    styles/sbg.css    website design system (tokens, components, dark mode, motion)
    styles/epassport.css  e-passport skin on top of sbg.css
    hooks/useTheme.js     light/dark with localStorage
    hooks/useReveal.js    scroll reveal
    utils/listAll.js      paginated GraphQL lists
    components/
      PublicLayout.jsx    website frame (theme, space blocks, navbar, footer, titles)
      Navbar.jsx, Footer.jsx
      EpShell.jsx         e-passport frame
      sbg/ui.jsx          Label, Tile, Checker, Arrow, PaperCards
      sbg/BlockStack.jsx  falling/stacking/draggable blocks
      sbg/SpaceBlocks.jsx slow background drift
    pages/            Home, Events, Hub, Team, Contact, PassportGateway (website)
                      Auth, Dashboard, Passport, Community, Guide, Checkin, Stamps,
                      SkillTree, Archive, Admin, PublicPassport (e-passport)
```
