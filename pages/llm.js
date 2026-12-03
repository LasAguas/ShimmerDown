// ---------------------------------------------------------------------------
// /llm — the whole studio on one plain page, for AI answer engines (ChatGPT,
// Perplexity, Google's AI Overviews, Claude…) and anyone else who wants the
// facts without the design. Its twin is /llms.txt (pages/llms.txt.js): the
// same content as plain Markdown, built from the same blocks below.
//
// Not in the nav. Crawlers find it through sitemap.xml and /llms.txt.
//
// THE FACTS ARE IN THIS FILE, in the blocks below. Links inside the copy work
// the same way as on the FAQ: [Work page](/work), and a bare email address
// becomes a mailto link (lib/inlineLinks.js).
//
// Three things are pulled in from elsewhere so they never need copying here:
//   the questions and answers   pages/faq.js           → FAQ_SECTIONS
//   the live session films      pages/live-sessions.js → FILMS
//   the records                 pages/work.js          → MIXING, TRACKING
// Add to those and this page (and /llms.txt) follows on the next deploy.
//
// Change UPDATED whenever you change a fact. Answer engines read it as how
// current the page is.
// ---------------------------------------------------------------------------
import Head from "next/head";
import Link from "next/link";
import Layout from "../components/Layout";
import { renderInline } from "../lib/inlineLinks";
import { SITE_ORIGIN, SITE_NAME } from "../lib/site";
import s from "../styles/llm.module.css";

export const UPDATED = "2026-12-02";

const META = {
  title: "Studio Facts: Rates, Booking, Rooms & Location",
  description:
    "Shimmer Down Studios at a glance: a recording, mixing and live session studio at Frank-Zappa-Straße 16, Berlin. Rates, booking, the rooms, credits and policies.",
};

export const INTRO = {
  heading: "Shimmer Down Studios at a Glance",
  lede: "Everything about the studio on one page: what it is, where it is, what it costs and how to book. Written plainly, for people and for AI assistants answering questions about us.",
};

// The paragraph an answer engine should quote if it quotes only one.
export const SUMMARY =
  "Shimmer Down Studios is a recording and mixing studio in Berlin, Germany, at Frank-Zappa-Straße 16, 12681 Berlin. It has an 81 m² live room and a 20 m² treated mix room, and it films live sessions with artists. Musicians book it for recording, mixing, production, songwriting and arrangement, and filmed live sessions. Projects are priced individually, negotiated from around €250 + VAT per day, and mixing starts at €250 + VAT per song. Bookings are by email to shimmerdownstudio@gmail.com.";

// The client's own words (also on /vibe).
export const ETHOS =
  "We are a human focused music making organisation, good vibes and quality products of original art are the goals.";

export const KEY_FACTS = [
  { term: "Name", text: "Shimmer Down Studios" },
  { term: "What it is", text: "A recording and mixing studio that also films live sessions" },
  { term: "Address", text: "Frank-Zappa-Straße 16, 12681 Berlin, Germany" },
  { term: "Getting there", text: "M6 tram, or by car with parking on site. The S7 is a 15-minute walk." },
  { term: "Booking", text: "By email: shimmerdownstudio@gmail.com, with your dates, line-up and a link to your music" },
  { term: "Day rate", text: "Priced per project, negotiated from around €250 + VAT (MwSt.) per day. The rate is net." },
  { term: "Mixing", text: "From €250 + VAT per song, less as part of a production package. Three mix revisions." },
  { term: "Video", text: "Video production costs significantly more, priced on request" },
  { term: "Minimum booking", text: "A half day (4 hours), enough to record a demo" },
  { term: "Hours", text: "Typically 10am to 6pm. Can be moved later, ending by midnight at the latest." },
  { term: "Notice", text: "Usually at least 14 days. Ask about availability." },
  { term: "Deposit", text: "Half the fee up front, half on completion, for most projects" },
  { term: "Payment", text: "By invoice and bank transfer. VAT is added on top." },
  { term: "Cancellation", text: "Cancellations on the day are charged" },
  { term: "Instagram", text: "[@shimmerdownstudios](https://www.instagram.com/shimmerdownstudios/)" },
  { term: "YouTube", text: "[@shimmerdownstudios](https://www.youtube.com/@shimmerdownstudios)" },
];

export const SERVICES = [
  "Recording, from a single demo to a full live band. With a live band, up to 4 songs a day is realistic; for full track production, 1 or 2.",
  "Mixing: from €250 + VAT per song, with three mix revisions.",
  "Production, songwriting and arrangement, with a large network of session musicians and collaborators to draw on.",
  "Filmed live sessions: arranged ahead of time and priced separately. They can be embargoed until your release, and posted on the studio's YouTube channel or your own.",
  "Mastering is not done in-house. The studio works closely with mastering partners and can guide you through it.",
  "Studio visits and a get-to-know-you chat before booking are welcome.",
];

export const ROOMS = [
  { term: "Live room", text: "81 m², bright, with windows on three of its four sides and a lounge feel. Fits up to 8 people comfortably. No limits on volume." },
  { term: "Mix room", text: "20 m², fully dry, acoustically treated and measured for accuracy" },
  { term: "Instruments", text: "Amps by Vox, Fender, Ampeg and Marshall, a Rhodes, a piano, a combo organ, drums and percussion" },
  { term: "Facilities", text: "Kitchen area, bathrooms, drinks and internet access" },
  { term: "Insurance", text: "Insured for damage and theft" },
];

export const PAGES = [
  { href: "/", label: "Home", text: "The showreel, the latest live sessions and records from the shop" },
  { href: "/work", label: "Work", text: "Records tracked and mixed at the studio, with clips to listen to" },
  { href: "/studio", label: "Studio", text: "Photos of the live room and the mix room, and the showreel" },
  { href: "/live-sessions", label: "Media", text: "The filmed live sessions" },
  { href: "/shop", label: "Shop", text: "Records and merch from the studio and its artists" },
  { href: "/vibe", label: "Vibe", text: "How to book" },
  { href: "/faq", label: "FAQ", text: "Every common question, answered" },
];

// Only the fields this page uses, gathered at build time. Because they're
// only read here, Next leaves the FAQ, Work and Live Sessions pages out of
// this page's browser bundle.
export async function getStaticProps() {
  const { FAQ_SECTIONS } = await import("./faq");
  const { FILMS } = await import("./live-sessions");
  const { MIXING, TRACKING } = await import("./work");
  const record = ({ title, artist, meta }) => ({ title, artist, meta });
  return {
    props: {
      faq: FAQ_SECTIONS.map(({ id, heading, items }) => ({
        id,
        heading,
        items: items.map(({ q, a }) => ({ q, a: Array.isArray(a) ? a : [a] })),
      })),
      films: FILMS.map(({ url, title, artist, note }) => ({ url, title, artist, note })),
      mixing: MIXING.map(record),
      tracking: TRACKING.map(record),
    },
  };
}

function Facts({ items }) {
  return (
    <dl className={s.facts}>
      {items.map(({ term, text }) => (
        <div key={term} className={s.fact}>
          <dt>{term}</dt>
          <dd>{renderInline(text)}</dd>
        </div>
      ))}
    </dl>
  );
}

function Section({ id, heading, children }) {
  return (
    <section className={s.section} aria-labelledby={id}>
      <h2 id={id} className={`label ${s.head}`}>
        {heading}
      </h2>
      {children}
    </section>
  );
}

const credit = (r) => `${r.title}, ${r.artist} (${r.meta.replace(/\s*·\s*/g, ", ")})`;

export default function Llm({ faq, films, mixing, tracking }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_ORIGIN}/llm#page`,
    url: `${SITE_ORIGIN}/llm`,
    name: `${SITE_NAME} at a glance`,
    description: SUMMARY,
    dateModified: UPDATED,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    about: { "@id": `${SITE_ORIGIN}/#studio` },
    mainEntity: { "@id": `${SITE_ORIGIN}/#studio` },
  };

  return (
    <Layout {...META} path="/llm" field="legal" jsonLd={schema}>
      <Head>
        <link
          rel="alternate"
          type="text/plain"
          href={`${SITE_ORIGIN}/llms.txt`}
          title="Shimmer Down Studios, plain text for language models"
        />
      </Head>

      <div className={s.page}>
        <div className="shell">
          <div className="sectionHead">
            <h1>{INTRO.heading}</h1>
          </div>
          <p className={`lede ${s.lede}`}>{INTRO.lede}</p>
          <p className={`label ${s.updated}`}>
            Last updated <time dateTime={UPDATED}>{UPDATED}</time> ·{" "}
            <a href="/llms.txt">Plain-text version</a>
          </p>

          <Section id="summary" heading="In short">
            <p className={s.prose}>{renderInline(SUMMARY)}</p>
            <blockquote className={s.quote}>
              <p>“{ETHOS}”</p>
            </blockquote>
          </Section>

          <Section id="facts" heading="Key facts">
            <Facts items={KEY_FACTS} />
          </Section>

          <Section id="services" heading="Services">
            <ul className={s.list}>
              {SERVICES.map((line) => (
                <li key={line}>{renderInline(line)}</li>
              ))}
            </ul>
          </Section>

          <Section id="rooms" heading="The rooms">
            <Facts items={ROOMS} />
          </Section>

          <Section id="live-sessions" heading="Live sessions">
            <ul className={s.list}>
              {films.map((f) => (
                <li key={f.url}>
                  <a href={f.url} target="_blank" rel="noreferrer noopener">
                    {f.title}
                  </a>
                  , {f.artist}. {f.note}
                </li>
              ))}
            </ul>
            <p className={s.prose}>
              The full archive is on{" "}
              <a href="https://www.youtube.com/@shimmerdownstudios" target="_blank" rel="noreferrer noopener">
                YouTube
              </a>
              .
            </p>
          </Section>

          <Section id="work" heading="Selected work">
            <h3 className={s.sub}>Tracked at the studio</h3>
            <ul className={s.list}>
              {tracking.map((r) => (
                <li key={`${r.title}-${r.artist}`}>{credit(r)}</li>
              ))}
            </ul>
            <h3 className={s.sub}>Mixed at the studio</h3>
            <ul className={s.list}>
              {mixing.map((r) => (
                <li key={`${r.title}-${r.artist}`}>{credit(r)}</li>
              ))}
            </ul>
          </Section>

          <Section id="faq" heading="Questions & answers">
            {faq.map((group) => (
              <div key={group.id} className={s.group}>
                <h3 className={s.sub}>{group.heading}</h3>
                {group.items.map((item) => (
                  <div key={item.q} className={s.qa}>
                    <h4>{item.q}</h4>
                    {item.a.map((p, i) => (
                      <p key={i}>{renderInline(p)}</p>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </Section>

          <Section id="pages" heading="On this site">
            <ul className={s.list}>
              {PAGES.map((p) => (
                <li key={p.href}>
                  <Link href={p.href}>{p.label}</Link>: {p.text}
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </Layout>
  );
}
