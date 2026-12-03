# Shimmer Down Studios — todo

Numbered so the code can point at them: search the repo for `TODO.md item 7`
and you'll land on the line that needs it.

Tags: **[BLOCKER]** stops launch · **[CONTENT]** needs something from the
client · **[POLISH]** makes it better, not possible

---

## 1. **[DONE]** Brodille is licensed "just for personal use"

Swapped for **Source Serif 4** (Google Fonts, OFL) — a text-weight classic
serif in the Georgia/Hoefler Text family, self-hosted via `next/font` in
`pages/_app.js` and set as `--font-body`. `Brodille-Regular.ttf` is deleted
from `public/fonts/`.

## 2. **[DONE]** Intro Rust needs a webfont licence

Swapped for **Jost** (Google Fonts, OFL) — a geometric grotesque in the Futura
family, matching the logo wordmark's character. Self-hosted via `next/font` in
`pages/_app.js`, set as `--font-display`. `IntroRust-Base.otf` is deleted from
`public/fonts/`. (Both faces used to load from Google's servers on every
visit, which sent each visitor's IP to Google and wasn't in the privacy
notice; they're served from this site's own domain now, so item 16 stays true.)

## 3. **[POLISH]** Three typefaces, on purpose — check you're happy with it

Form fields, legal prose and product prices still use `--font-fine` (a plain
system sans) rather than the body serif, and all the small uppercase labels
use the display face. Unlike Brodille, Source Serif 4 doesn't break down below
16px, so `--font-fine` is now a deliberate stylistic choice rather than a
technical necessity — it could go away and the site would drop to two faces,
if you'd rather.

## 4. **[DONE]** The Impressum has real data now, and it's been lawyered

`pages/impressum.js` has the right *shape* (§ 5 DDG, § 18 Abs. 2 MStV, EU-ODR,
plus a privacy section) and is filled in with the freelancer's real details
(Barney Jack Walsinghan Riley, Mehringdamm 97, 10965 Berlin, Steuernummer
DE 14/494/00849 — the studio is not a UG/GmbH/GbR, so there's no
Handelsregister entry or separate managing director). Confirmed up to date.

## 5. **[CONTENT]** Real studio details

Not the Impressum (item 4) — that's the legal operator's registered address
(Mehringdamm 97), confirmed correct and separate on purpose. This is the
*studio's* own public-facing details: day rate, block rate, opening hours,
and whether the street address should be shown to visitors at all.

Current state: no placeholder is shown anywhere any more (the old
"Placeholder Straße" text is gone from the footer and `/contact`), but
nothing real has replaced it either — right now the site shows no address,
no rate and no hours to a visitor. The studio's street address
(Frank-Zappa-Straße 16, 12681 Berlin) and the Impressum's phone number
*are* already used in the invisible JSON-LD on `/` (`pages/index.js` →
`SCHEMA`) for Google — but that's markup, not something a visitor sees.

Day rate, hours and address are now on `/faq` and `/llm` (from the client's
FAQ document, item 25). Still open: the `SCHEMA.openingHours` gap noted in
item 28, and whether the address should appear on the main pages too.

## 6. **[DONE]** Real social URLs

Instagram is `https://www.instagram.com/shimmerdownstudios/` — fixed in all
three places it was hardcoded: `components/SiteFooter.js` → `SOCIAL`,
`pages/links.js` → `LINKS`, and added to `pages/index.js` → `SCHEMA.sameAs`
(it was missing there entirely). YouTube was already correct everywhere.

## 7. **[DONE]** The real domain

`lib/site.js` → `SITE_ORIGIN` builds every canonical, `og:url` and `og:image`,
the sitemap and the structured data. It was a guess
(`https://shimmerdownstudios.com`, which doesn't resolve), so every canonical
pointed at a site that doesn't exist. It reads the `SITE_ORIGIN` environment
variable, now set in Vercel to `https://www.shimmer-down-studios.com` (the
apex redirects to `www`) — see item 18.

## 8. **[POLISH]** YouTube poster frames come from Google's CDN

`components/VideoEmbed.js` doesn't load YouTube until someone clicks play — so
no cookies are set and no consent banner is needed. But the poster image is
still fetched from `i.ytimg.com`, which leaks the visitor's IP to Google. To be
fully first-party, download the three poster frames into `public/images/` and
pass them as the `poster` prop.

## 9. **[DONE]** Hero videos

The home page hero is now the showreel (`pages/index.js` → `HERO.slides`),
autoplaying muted and looped, hosted on Vercel Blob rather than `public/` —
at 43MB it's well over the ~4MB this item originally called for since it's
the same file also used for the studio showreel. Worth cutting a short,
dedicated silent loop for the hero specifically if that weight ever shows up
in load-time numbers; `components/Hero.js` needs no changes to take it,
just a new `src`/`poster` on the slide.

## 10. **[DONE]** Real sleeve art for /work

Real sleeve art for all 10 records is in, square crops from the artists, in
`public/images/art/` (kebab-case filenames). `placeholder-*.jpg` is no
longer referenced from `pages/work.js`, and the `placeholder-*.jpg` files
themselves are deleted from `public/images/art/`.

## 11. **[DONE]** Real audio for /work

Real 60–90s MP3 clips are in `public/audio/` (kebab-case filenames) and
`pages/work.js` points each record at its own clip. `placeholder-track.wav`
is deleted too.

## 12. **[DONE]** The showreel

`pages/studio.js` → `SHOWREEL.src` now points at the mp4 on Vercel Blob,
played through `VideoEmbed`'s click-to-play facade (paused until pressed).

## 13. **[DONE]** Real studio photography

Filled in — 21 real photos in `public/images/gallery/`, renamed and resized
on the way in. `pages/studio.js` → `GALLERY` uses all of them; the home page
hero (`pages/index.js` → `HERO.slides`) and the default `ogImage` in
`components/Layout.js` were pointing at files that didn't exist at all and
now use real shots too.

## 14. **[CONTENT]** Real studio specs

`pages/studio.js` → `SPECS`. Room size, console, monitoring, converters,
backline list. These are invented and a client will notice.

## 15. **[POLISH]** Contact page has no form, by choice

`/contact` is a big mailto link rather than a form — an enquiry about studio
time is a conversation, and a mail client the sender trusts beats a text box.
If you'd rather capture enquiries in the dashboard: create a form in
**Mailing → Forms**, and it can be wired up exactly like the footer sign-up
(`components/Newsletter.js` + `pages/api/newsletter/*`).

## 16. **[DONE]** Keep the privacy notice true

Confirmed current: the Datenschutz section of `/impressum` matches what the
site does *today* — newsletter to the dashboard, click-to-load YouTube,
Stripe via the dashboard for the shop, the self-hosted analytics, the
consent-gated Meta Pixel. Standing rule, not a one-time task: **if the site
later gains a new analytics tool, an embedded map or a contact form, that
section has to change with it** — and a new tracker would also mean
revisiting the consent banner.

## 17. **[CONTENT]** Rename the shop's products so the artist rack works

The store is **published now** — `/store` is live with two products, *El Fuego
Vinyl* (€10, currently showing **sold out**: stock is 0 in the dashboard) and
*Shimmer Down Studios T-Shirt* (€20, S/M/L/XL). Two things still need doing:

**a) Prefix the names.** Neither product carries an artist prefix, so both land
in "Other" and the rack collapses to a plain grid (by design — one artist isn't
a rack). Rename them in **Admin → Webstore** and all three spines appear:

| Rename it to                        | Shows up under      | Displays as       |
| ----------------------------------- | ------------------- | ----------------- |
| `LBJ — El Fuego Vinyl`              | Los Baby Jaguars    | El Fuego Vinyl    |
| `SD — Studios T-Shirt`              | Shimmer Down        | Studios T-Shirt   |
| `Rising-sun print`                  | Other               | Rising-sun print  |

Separator can be `—`, `–`, `-` or `:`. Accepted prefixes live in
`lib/artists.js` — add an artist there and start prefixing.

**b) Add product photos and restock.** Both products have an empty `images`
array, so the cards show blank grey squares. And El Fuego Vinyl's stock is 0,
so it reads "Sold out" — intended if true, worth checking if not. Shipping is
€0 on both, which is also worth a look.

## 18. **[DONE]** Vercel environment variables + the return-URL allowlist

Set on the **ShimmerDown** Vercel project from `.env.local.example`:
`LAS_AGUAS_API`, `STORE_SLUG`, `NEWSLETTER_FORM_SLUG`, `NEWSLETTER_FORM_ID`,
`SITE_ORIGIN`. The live hostname (`www.shimmer-down-studios.com`) is also
now on `STORE_RETURN_URL_ALLOWLIST` on the **dashboard's** Vercel project
(`las_aguas_dashboard`) — that's the separate one enforcing checkout's
return URL, so buyers land back on `/store` with a receipt instead of on
lasaguasproductions.com.

## 19. **[DONE]** Source images are 6–8MB each

Was `public/images/studio-*.jpg` — turned out those paths didn't exist; the
references were stale (see item 13). The real photos that replaced them live
in `public/images/gallery/`, downscaled to 2400px on the long edge and
re-encoded on the way in (440–840KB each, down from 4–6.8MB straight off the
camera).

## 20. **[DONE]** Fonts are .otf/.ttf, not .woff2

Moot — items 1 and 2 replaced both faces with Google Fonts, served as woff2
automatically.

## 21. **[DONE]** No favicon

`pages/_document.js` now links `public/images/logos/shimmer-down-logo-simple-small.png`
as the favicon.

## 22. **[DONE]** No sitemap.xml or robots.txt

`pages/sitemap.xml.js` and `pages/robots.txt.js`, both built from
`lib/site.js`. **Add new pages to `PATHS` in `pages/sitemap.xml.js`.** Once the
domain is final (item 7), verify the site in Google Search Console and Bing
Webmaster Tools and submit `/sitemap.xml`.

## 23. **[POLISH]** Not a git repository yet

`.gitignore` is written but nothing is initialised. `git init`, first commit,
push, then connect the repo to Vercel.

## 24. **[POLISH]** Nav copy lives in the component, not a page

The brief was "content inline on page files", and page copy is — every word on
`/work` is in `pages/work.js`. But the nav labels and the footer's contact
block appear on all six pages, so they sit at the top of
`components/SiteNav.js` and `components/SiteFooter.js` instead. Flagging it in
case you'd rather they were somewhere else.

## 25. **[DONE]** FAQ answers are the client's own

`pages/faq.js` → `FAQ_SECTIONS` now holds the client's FAQ document
(December 2026), grouped into its seven sections and lightly copy-edited. The
page is indexable again, in the sitemap, and carries FAQPage structured data
built from the same list. The same list feeds `/llm` and `/llms.txt`.

Gaps the document left, worth a line from the client when convenient (the
unanswered half of each question was trimmed rather than guessed):
- Weekend bookings (the hours question; the doc's 3b was blank).
- Smoking at the studio (the facilities question).
- Shipping costs per region (Germany / EU / UK / US / rest of world) and
  order tracking.
- "How do I book a session? … get in touch here": "here" had no link, so the
  answer points at the studio email.

The cookie answer also says what "Accept" does (return visits, scroll depth,
the Meta Pixel), to match the privacy notice in `/impressum`. The document
only described the anonymous "Essential only" data.

## 25b. **[CONTENT]** `/llm` and `/llms.txt`, the page for AI answer engines

`pages/llm.js` is a plain fact sheet (rates, booking, rooms, credits, every
FAQ) and `pages/llms.txt.js` serves the same content as Markdown at
`/llms.txt`. The facts are hand-written at the top of `pages/llm.js`; films,
records and FAQs are pulled from their own pages, so adding a record on
`/work` adds it there too. **Change `UPDATED` in `pages/llm.js` whenever a
fact changes.** Not in the nav or footer on purpose; it's in the sitemap.

## 26. **[POLISH]** No newsletter opt-in at checkout

Buyer name/email/shipping address flow into the dashboard's order record
automatically — Stripe collects them, the dashboard's own webhook reads them
back on `/api/store-public/confirm`, nothing here has to forward them. But
that's a *purchase*, not a mailing-list signup: `lib/cartContext.js`'s
`checkout()` never sends `newsletterOptIn`, and there's no checkbox anywhere
in `CartButton.js` offering one. Right now the only way onto the list is the
footer's own sign-up (`components/Newsletter.js`). Worth adding a "keep me
posted" checkbox to the basket dropdown if the client wants buyers folded into
the list by default — not currently broken, just a gap.

## 27. **[POLISH]** Decide on the logo in the hero

The nav is settled: `components/SiteNav.js` now renders the "Variation G —
Even Dot Cadence" wordmark (inlined as SVG from
`public/images/logos/logo-wordmark-dots.svg`, with its baked-in white
background rect dropped so it can take `color` the same way the text it
replaced did) instead of "Shimmer Down" text. The small mark sits in the
footer next to the copyright line (`components/SiteFooter.js`). Both are
live everywhere.

Still open: the home hero's giant title. `/preview-logo` compares the real
logo artwork against the plain text at `/` — note its nav half is now stale
(it shows an earlier candidate, `logo-text-only.png`, not the Variation G
wordmark that actually shipped) so judge it on the hero only. The page now
only exists under `npm run dev`; on the live site it answers 404 (it carries
draft copy, so visitors shouldn't be able to reach it). If the hero
treatment should ship, fold it into `pages/index.js` and delete
`components/SiteNavLogo.js`, `components/LayoutLogo.js`,
`pages/preview-logo.js` and `styles/previewLogo.module.css`. If not, delete
those same four files anyway — nothing else references them.

## 28. **[CONTENT]** SEO: what's done, and what needs the client

Done in code (no visual change): canonical/`og:*` origin from `lib/site.js`,
keyword titles and longer meta descriptions on every page, 1200×630 share
images in `public/images/og/`, an H1 on every page, `noindex` on `/links`,
sitemap + robots, a real 404, JSON-LD (studio + website on `/`, VideoObject on
`/live-sessions` and `/studio`, Product on `/store`), products baked into the
HTML of `/store` and `/`, optimised film thumbnails and hero poster, and
self-hosted fonts.

Also now done: Instagram added to `SCHEMA.sameAs` (item 6); turned out "Berlin"
already appears in visible body copy on both `/` (the Sessions intro) and
`/contact` (the lede), and the footer already carries a visible "FAQ" link —
those two copy items in the old version of this list were stale. `/faq` is
indexable and in the sitemap now that its answers are the client's own
(item 25), with FAQPage structured data.

Still needs something from the client or a decision:

- **Studio opening hours.** `SCHEMA.openingHours` is still missing — no hours
  confirmed yet (item 5). The address and phone are already in there
  (Frank-Zappa-Straße 16, 12681 Berlin; the Impressum's phone), separate from
  the Impressum's own Mehringdamm address, which stays correct for § 5 DDG.
  Needed for a Google Business Profile too, whose name/address/phone must
  match this exactly.
- **hreflang.** `Layout` emits `hreflang="en"` + `x-default` on every indexable
  page. If a German version is built, pass `alternates={{ en: "/x", de: "/de/x" }}`
  from both versions (and consider `xhtml:link` entries in the sitemap).
- **The hero video.** It's a ~57 MB mp4 (item 9) that autoplays for everyone,
  including on mobile data. A 3–5 MB silent loop cut for the hero is the
  single biggest remaining speed win, and speed is a ranking factor.
- **`/studio`'s specs are still placeholder** (item 14 — "Placeholder 1",
  "Placeholder Ampeg", literally). Deliberately *not* blanket-`noindex`ed like
  `/faq` was, since the rest of that page (real photography, the real
  showreel) is worth indexing — but the gear list reads as junk to a crawler
  until it's real. Fill it in, or wrap just that block from crawlable text if
  you want it to stay invented for longer.
- **Copy that needs the client's OK** (it changes what's on screen): a page
  per Live Session film — the biggest long-term SEO win left, but real work
  (a page, copy and probably its own share image per film), not a quick add.
- **Impressum indexing.** `/impressum` is indexable and carries a personal
  name, address, phone and tax number. Legally it must be reachable; whether
  it's *indexed* is the client's call (`robots="noindex"` if not).
- **German-language reach.** Most local searches for a Berlin studio are
  probably German ("Tonstudio Berlin"). Decide whether the site stays
  English-only.
- **The "Example Item" (€1.00)** — being removed directly in the dashboard
  (Admin → Webstore), not a code change.
