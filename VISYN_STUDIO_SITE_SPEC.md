# Visyn Studio — Site v2 Spec (TikTok Live & Shop Accelerator)

The live site at **visyn.studio**. Plain HTML/CSS/JS, no framework, deployed
via GitHub Pages from `main` at the repo root. The `CNAME` file must stay.

> **v1 (photo shoot positioning) is retired.** Its history lives in this repo
> behind the `v1-photo-shoots` tag and in the `visyn-studio-v1-archive` mirror.
> Nothing from that positioning should return to the served site.

---

## 1. Pages

| File | Route | Indexed | Purpose |
|---|---|---|---|
| `index.html` | `/` | yes | Homepage — the whole pitch |
| `services.html` | `/services` | yes | What we handle, in more depth, and how you pay (`#pricing`) |
| `case-studies/boxed-joy-co.html` | `/case-studies/boxed-joy-co` | yes | Full Boxed Joy Co. case study, ungated. The nav's **Results** link points here. One folder down, so it uses root-relative (`/assets/…`) paths |
| `contact.html` | `/contact` | yes | Booking + email |
| `privacy.html` | `/privacy` | yes | Privacy policy: Google Analytics, Google Fonts, HubSpot booking and intake form, GitHub Pages hosting. Linked from every footer. **Update it whenever a new third-party service is added to the site** |
| `about.html` | `/about` | **no** (`noindex, nofollow`) | Founder story. The only page where founder names appear |
| `founding-5.html` | `/founding-5` | **no** (`noindex`) | The Founding 5 offer. Off the homepage since Dec 22, 2026; not linked from any menu, the sitemap or `llms.txt`. Share the link directly with founder-led brands |
| `404.html` | — | no | Not-found. Root-relative asset paths so it renders at nested URLs |

Nav, the same on every page (404 shows only the logo and the CTA). Each item is
a plain label with a short line under it:

| Label | Short line | Goes to |
|---|---|---|
| Services | TikTok, ads and email | `/services` |
| Results | Boxed Joy: +650% sales | `/case-studies/boxed-joy-co` |
| How it works | Three steps | `/#how-it-works` |
| Pricing | Paid when you grow | `/#pricing` |
| About | Meet the humans | `/about` |

No drop-down until Services has pages of its own (Ian, Dec 30, 2026). Keep every
nav link in the HTML, never added by script, so crawlers can follow it. The page
you're on carries `aria-current="page"`.

**Pricing message.** Pay-for-performance stays the headline ("We get paid when
you grow"), with retainers for established brands. Never write "no retainer"
outside the Founding 5 page. No prices on the site: quotes follow the team's
pricing framework.

Founder names and photos must never appear on the homepage.

---

## 1b. Search, AI discoverability and analytics

| File or tag | What it does | Keep it current when… |
|---|---|---|
| `robots.txt` | Allows every crawler, and names the AI search crawlers (OpenAI, Anthropic, Perplexity, Google, Apple) explicitly. Points to the sitemap | Never block a page here to hide it — crawlers then can't see its `noindex` tag. Use the robots meta tag instead |
| `sitemap.xml` | Lists the indexed pages, with `lastmod` | A public page is added or its content changes. Leave out About, 404 and unlinked offer pages |
| `llms.txt` | Plain-language summary for AI assistants ([llmstxt.org](https://llmstxt.org)): what Visyn does, who it's for, how pricing works, results, key pages | Positioning, pricing, services or results change |
| `<link rel="canonical">` | On every indexed page, pointing at the clean URL (`/services`, not `/services.html`) | A page is added |
| JSON-LD | `Organization` + `WebSite` on the homepage; `Service` with an offer catalog on Services | The description or service list changes |

**Google Analytics 4** (`G-XNC56YQGF5`) loads first in every page's `<head>`.
`site.js` adds two events: `book_call_click` (any `[data-book]` link, with the
button text) and `email_click` (any `mailto:` link). Mark `book_call_click`
as a key event in GA4. Bookings complete on HubSpot, so HubSpot holds the
true booking count.

**Google Search Console** should hold a property for `https://visyn.studio/`
with `sitemap.xml` submitted. ChatGPT search draws on several sources, Bing
among them, alongside OpenAI's own crawler (OAI-SearchBot, allowed in
`robots.txt`), so import the property into **Bing Webmaster Tools** as well.

---

## 2. Configuration constants

All in `assets/js/site.js`, at the top of the file:

| Constant | Current value | Notes |
|---|---|---|
| `BOOKING_URL` | `https://meetings.hubspot.com/philip-koberlein/discovery` | HubSpot group scheduling page (Philip + Steve; books only when both are free). After booking it redirects to the HubSpot intake form. Every `[data-book]` element resolves to this. Single source of truth |
| `SHOW_BOXED_JOY_STATS` | `true` | Gates the Boxed Joy figures in `#results` |

Add a booking CTA by putting `data-book` on the anchor — never hard-code the URL.

---

## 3. Design system

### Color tokens (`:root` in `assets/css/styles.css`)

| Token | Hex | Use |
|---|---|---|
| `--eggshell` | `#F5F2DE` | Main page background |
| `--amethyst` | `#271442` | Hero, dark bands, footer; accent text on light sections |
| `--moss` | `#4D891F` | Primary CTAs on light, stat numbers, step numbers, card headers |
| `--lime-cream` | `#FFFE9B` | Pricing and Founding 5 bands; CTA buttons on amethyst sections; Results figures |
| `--carbon` | `#222222` | Body text on light sections |
| `--near-white` | `#FCFCFC` | Body text on dark sections |

**Prism colours** (`--prism-*`), sampled from the logo's V: greens `#4E781B`,
`#3C591E`, `#313C1D`, `#688857`; purples `#653B7B`, `#3E2154`, `#221131`;
lime `#FFFF94`; cream `#EFE6B9`. **Decorative only, never text**: hero
spotlights, the faceted icon badges, the chip markers.

**Terracotta and Honey Bronze are fully retired.** They were previously kept
alive by the old wordmark; with the green logo in place they no longer appear
anywhere on the site.

### Logo

SVG lockups in `assets/img/logo/`: the faceted prism **V** plus the
**ISYN STUDIO** wordmark. All share one canvas (1871.92 x 314.1), so they are
drop-in interchangeable.

| File | Wordmark | Used on | Source |
|---|---|---|---|
| `visyn-studio-logo.svg` | Amethyst `#271442` | Nav (Eggshell) | **Derived** — supplied dark-bg file with only the wordmark fill changed to Amethyst. Replace with an official light-background file if one is produced |
| `visyn-studio-logo-dark-bg.svg` | White | Footer and OG image (Amethyst) | Supplied, unmodified |
| `visyn-studio-logo-mono-white.svg` | White, flat V | Not used yet — for photos or busy backgrounds | Supplied, unmodified |

Supplied files carry a C2PA content credential and are kept byte-for-byte.
The derived file has it stripped, because the credential hashes the original
bytes and would no longer verify.

Display widths are tokens (`--logo-w: 220px`, `--logo-w-small: 176px`). The V
is nearly twice the height of the wordmark, so the lockup needs more width
than a plain wordmark to keep the letters legible.

### Favicon

The prism V, supplied as a square transparent PNG, built into:

- `favicon.ico` at the site root: 16, 32 and 48px, for browser tabs.
- `assets/img/favicon/favicon-192.png`: Android and high-density tabs.
- `assets/img/favicon/apple-touch-icon.png`: 180px, the V on white with
  padding, because iOS paints transparency black and rounds the corners.

Every page links all three in `<head>`, after the Google tag. visyn.studio
and visyn.cloud use the same files; replace both sets together.

### Contrast rules — requirements, not suggestions

Measured ratios (verified against WCAG 2.1):

| Pair | Ratio | Rule |
|---|---|---|
| Near White on Moss | **4.17:1** | Large text only. WCAG counts "large" as ≥24px at any weight **or** ≥18.66px at 700+. Moss button labels are Jost **700 at 19px** (`--btn-label`); lowering either the weight or the size breaks AA |
| Moss on Eggshell | **3.79:1** | Large text only: step numbers, the 35+ figure, Services card headers, all **≥24px**. Never use Moss at body size on Eggshell. The test suite checks every Moss-coloured text node on every page |
| Carbon on Eggshell | 14.12:1 | Body text on light |
| Near White on Amethyst | 16.18:1 | Body text on dark |
| Amethyst on Lime Cream | 15.73:1 | Buttons + headings on the Founding 5 band |
| Lime Cream on Amethyst | 15.73:1 | Results figures |
| Near White on Moss Deep | 5.86:1 | The Tools bento tile |
| Hero text over spotlights | ≥5.5:1 worst case | Measured by sampling rendered pixels behind every hero text line at nine points in the sweep cycle, at 375, 900 and 1280px. Re-run that check after changing beam colours, alphas or the phone prism opacity |
| Amethyst on Eggshell | 14.73:1 | Small accent text on light sections |

Small accent text on light sections uses **Amethyst**, never Moss.
On Amethyst sections, primary buttons are **Lime Cream with Amethyst labels**.

Every interactive element has a visible `:focus-visible` state, and
`prefers-reduced-motion: reduce` disables all animation and smooth scrolling.

### Section color map

Homepage, in order:

| Section | Background | Treatment |
|---|---|---|
| Nav | Eggshell | Amethyst labels in Jost 700, short lines in Lora at 70% Amethyst, a prism strip under the hovered or current item; CTA button Moss. On phones it opens as a full Amethyst sheet with a Lime Cream CTA |
| Hero `#top` | Amethyst | Near White; primary CTA Lime Cream. Prism V on the right (behind the copy at 30% on phones); four spotlights in prism colours sweep up from the bottom edge. The pause button sits in the bottom-right corner |
| The problem | Eggshell | Prose beside an illustrative chart (labelled “Illustration, not real data.”). The chart draws itself on first view; a two-button toggle switches lines |
| The guide | Eggshell | “35+” in Moss, three promise chips. No founder names or photos |
| How it works `#how-it-works` | Eggshell | Step numbers in Moss |
| Results `#results` | Amethyst | Boxed Joy figures in Lime Cream, counting up once on screen; ghost button to the full case study |
| What we handle + Tools | Eggshell | Bento grid: TikTok Live & Shop (Lime Cream, broadcast rings), Ads (Amethyst), Email & SMS (Eggshell), Amazon (Near White), Tools `#tools` (Moss Deep). Icons on faceted prism badges |
| Pricing `#pricing` | Lime Cream | Amethyst headings, Carbon body; two plan cards (Performance, Retainer) on Near White, and a ticket for the free Live Growth Audit with the Moss CTA. Replaced the Founding 5 band, which moved to `/founding-5` |
| Why Visyn | Eggshell | Real `<table>`; the Visyn column is raised on a Lime Cream card with check marks |
| Closing CTA `#closing-cta` | Amethyst | Near White; CTA Lime Cream |
| Footer | Amethyst | Near White |

Closing → Footer are consecutive Amethyst bands, separated by a thin Lime
Cream rule (`<hr class="band-rule">`).

### Typography

Google Fonts, loaded on every page:

- **Jost** — headings and button labels, at **weight 700**. Jost's 400 is
  light, unlike the single heavy weight Lilita One shipped, so the 700 is
  load-bearing for both look and contrast.
- **Lora** — body copy

Body copy is capped at `--measure` (68ch, under the ~75-character target) with
`line-height: 1.65`.

### Guardrails

- Numbered markers appear **only** in "How it works" — it is a real sequence.
  The "What we handle" cards are not numbered.
- The hero eyebrow is the **only** eyebrow label on the site.
- **No all-caps labels anywhere.** Headings are sentence case.
- Motion (Ian asked for it, superseding the original “one motion moment”):
  - **Looping:** hero spotlights, prism glint, the live icon and its
    broadcast rings. Every looping animation stops with the round pause
    button in the hero's bottom-right corner (WCAG 2.2.2).
    The choice is remembered in `localStorage`.
  - **Once:** hero copy rise on load; the chart draw; count-up figures
    (35+ and the Boxed Joy results, each with an `sr-only` twin holding the
    final value); the seats lighting up.
  - `prefers-reduced-motion: reduce` turns all of it off. Everything shows
    in its finished state and the pause button is hidden.
  - Still **no generic fade-and-slide on scroll** for sections.
- Seat numbers on the Founding 5 ticket are seat labels, not sequence markers.
- **No AI-generated imagery.** Where a photo belongs, use
  `.placeholder-block` in Amethyst or Moss with a short label. Real footage
  from Boxed Joy Co. replaces these once approved.

---

## 4. Responsive

- Works at **375px** with no horizontal scroll on the page body
  (`overflow-x: clip` on `body`; `clip` rather than `hidden` so the sticky nav
  keeps working).
- The comparison table scrolls horizontally **inside `.table-scroll`** with
  the first column pinned via `position: sticky`. The raised Visyn card is
  positioned by the fixed column widths (`table-layout: fixed`, 25/27/24/24%);
  change those together.
- The nav's height is the `--nav-h` token (80px, 68px on phones). From 861px to
  1279px the short lines are hidden and the labels stay. At 860px and below the
  menu is a full-screen sheet with both, and Escape closes it.
- The Tools tile keeps `id="tools"` for old links, though the nav no longer
  points to it. `site.js` re-aligns page anchors while fonts swap in so the
  target clears the sticky nav.
- Mobile sticky bottom CTA appears once the hero has scrolled out of view and
  hides while `#closing-cta` is on screen. Hidden entirely above 860px.

---

## 4b. Boxed Joy section on the homepage

The homepage uses the case study's figures (4c), so the two pages always agree:
monthly sales **+650%**, orders **+682%** and new customers **+771%**, monthly
averages for Jul–Oct 2026 against Jan–Jun 2026, from Shopify analytics.
Change them on both pages together, and in the nav's Results line on every page.

**Prism chart.** Beside the copy, 2026's monthly sales stand as cut-glass
columns in the logo's colours: Amethyst before Visyn, Lime Cream and green
after. Each height is that month over the January–June average, the same values
as the candy columns on the case study. The columns rise once when they come on
screen (`site.js`, "Prism chart"). Keep the candy colours off this page.

The copy says August was her best month because October also beat July. Until
Dec 30, 2026 the cards used a May–August order export instead.

## 4c. Boxed Joy case study page — figures

From Ian's deck *Boxed Joy Co. Case Study · Visyn Studio (v2)* (Dec 1, 2026).
Headline figures compare monthly averages, **Jul–Oct 2026 vs Jan–Jun 2026**,
from Shopify analytics (sales include shipping and tax). Channel figures carry
their own periods and sources on the page (Klaviyo, Yotpo Loyalty). The page
shows percentages and policy prices only — **no dollar revenue** without
Kelly's sign-off.

**Hero.** Lime Cream band: a phone on a live in front of a ring light, with
candy pouring out and piling up (`assets/js/live-hero.js`, styles in 18b).
Pressing the phone throws more. The chat is made up and labelled
"Illustration, not a real chat." The pink, orange, teal and violet candy
colours are for this page's artwork only, never for the rest of the site.

**Six problems, one at a time.** Below the hero the page is six full-width
bands, each with one problem, its fix and one figure, and each dripping into
the next so the page never looks finished early. Styles are in 18c and the
behaviour is in `assets/js/case-study.js`. Each picture has a Before/After
switch that plays once by itself. Then comes the candy year: sales by month as
candy columns, filled by dragging a candy across 2026. Both work from the
keyboard, and the page still shows everything without JavaScript.

| # | Problem | Figure | Source |
|---|---|---|---|
| 1 | Fans kept missing her lives | +102% sales per text alert | Deck v2 |
| 2 | Buyers couldn't tell how to order | Visits adding to cart 10.6% to 17.7% (+67%) | Shopify |
| 3 | Her website didn't know she was live | Conversion +127% | Deck v2 |
| 4 | Baskets were too small | Order value +38%, items +16% | Deck v2 |
| 5 | Costs were eating her margins | Net sales per day +14% after the September 24 pricing | Deck v2; cost wording approved by Ian, Dec 30, 2026 |
| 6 | Customers didn't come back often enough | Orders per customer 1.2 to 2.2 | Shopify, Mar-Jun vs Jul-Oct 2026 |

Do not add a percentage for the cost increases or the margin.

**Live auctions.** The band after the headline numbers is a make-believe
auction: the ring light is the countdown, made-up bidders bid, and a visitor
can press Bid. A late bid adds five seconds. Styles are in 18d and the
behaviour is in `assets/js/auction.js`. It must keep its "made-up bids" label
and must never show a real buyer or a real price.

The figure, **44%**, is TikTok Shop sales made during lives as a share of all
live sales, Nov 1–29, 2026, shipping included, from Ian's live sales sheet (432
auction orders in eight auction lives). "Mixed results" for the earlier tries
comes from the June 29 and July 30, 2026 meeting notes. Do not name the
platform she tried.

## 5. Open TODOs

- **Founding 5 fee detail**: `<p class="fee-detail">` on `/founding-5` is
  intentionally empty, pending a pricing decision. Do not invent a percentage.
- **Kelly's testimonial video**: embed it on the case study page where the
  `TESTIMONIAL VIDEO` comment sits, from `youtube-nocookie.com`, and add
  YouTube to `privacy.html` in the same change.
