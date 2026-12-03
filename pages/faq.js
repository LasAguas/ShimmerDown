// ---------------------------------------------------------------------------
// /faq — the questions people usually have before they write in, grouped the
// way the client's own FAQ document groups them. Reachable from the Contact
// page and the footer, deliberately not in the main nav — it's a reference
// for someone who's already decided to reach out, not a landing page.
//
// ALL COPY IS IN THIS FILE. Add a question by adding { q, a } to a section's
// `items` in FAQ_SECTIONS below; add a section by adding another object.
//
//   a   one paragraph as a string, or several as an array of strings
//   links inside the copy: [Work page](/work), and any email address on its
//   own becomes a mailto link (lib/inlineLinks.js)
//
// The answers are the client's (from "FAQs Shimmer Down.pdf", December 2026),
// lightly copy-edited. The same list also feeds the FAQPage structured data
// below, the /llm page and /llms.txt, so nothing needs repeating anywhere.
// ---------------------------------------------------------------------------
import { useState } from "react";
import Layout from "../components/Layout";
import { renderInline, plainInline } from "../lib/inlineLinks";
import { SITE_ORIGIN } from "../lib/site";
import s from "../styles/faq.module.css";

// Same address as the footer (components/SiteFooter.js), the Impressum and the
// JSON-LD on the home page — change all of them together.
const EMAIL = "shimmerdownstudio@gmail.com";

const META = {
  title: "Studio Booking, Rates & Recording FAQ",
  description:
    "Shimmer Down Studios, Berlin: day rate from €250 + VAT, mixing from €250 per song, half-day minimum, hours, deposit, live sessions, the room, and shop shipping.",
};

const INTRO = {
  heading: "Frequently Asked",
  lede: `Common questions we get. Something on your mind that isn't answered here? Email us at ${EMAIL}.`,
};

export const FAQ_SECTIONS = [
  {
    id: "rates",
    heading: "Rates & services",
    items: [
      {
        q: "What are your rates?",
        a: [
          "We prefer to price by project, because the arrangement of time, collaboration and resources can be flexible.",
          "As a rough guide, prices are negotiated from around €250 + MwSt. (VAT) per day.",
          "That doesn't include video production, which costs significantly more. Those prices vary, so please ask.",
        ],
      },
      {
        q: "How long is a “day”? Is overtime charged?",
        a: "Days are long: we love what we do. Overtime applies if a project goes past the agreed number of revisions, or if its scope grows. A half day counts as 4 hours.",
      },
      {
        q: "Is there a deposit?",
        a: "For most projects we ask for half the fee up front and half on completion. This can vary between types of project.",
      },
      {
        q: "What's the cancellation and rescheduling policy?",
        a: "We do our best to work around everyone's schedules and busy lives. Cancellations on the day are charged.",
      },
      {
        q: "Do I own my recordings or stems?",
        a: "Yes, of course. The mixes, though, aren't yours until final delivery and payment.",
      },
      {
        q: "How much is a mix, or mastering, per song or per EP?",
        a: "Starting at €250 + MwSt. (VAT) per song, varying with the size and scope of the project. It's less when it's part of a production package.",
      },
      {
        q: "How many revisions are included?",
        a: "Generally three mix revisions. That's the advised and agreed timetable for any mixing project.",
      },
      {
        q: "Do you do stem mastering, vinyl or DDP, instrumentals, Atmos?",
        a: "We don't consider ourselves mastering engineers, but we work closely with partners who are very good ones, and we can help you through that process.",
      },
      {
        q: "Do you offer songwriting, arrangement or session musicians?",
        a: "Yes. The space is a great place to work, however finished or unfinished a project is, and we have a large network of contacts who can collaborate on any project.",
      },
      {
        q: "Are you insured? What if gear is damaged or stolen?",
        a: "We're insured for damage and theft.",
      },
    ],
  },
  {
    id: "booking",
    heading: "Booking & pricing",
    items: [
      {
        q: "How do I book a session?",
        a: `To organise a recording day or a live session, email us at ${EMAIL} with your dates, your line-up and a link to your music. The same address works for any other request too.`,
      },
      {
        q: "How far ahead should I book? How soon can you fit me in?",
        a: "Please book as early as you can so we can make sure the dates are free. We can usually fit in new sessions with at least 14 days' notice, but it's best to ask about availability.",
      },
      {
        q: "What are your hours? Can I book evenings or overnight?",
        a: "A typical recording day runs from 10am to 6pm, but it can be moved later. The latest a session can end is midnight.",
      },
      {
        q: "How do I pay? Do you issue invoices? Are prices net or gross of VAT?",
        a: "We issue invoices, and payment is by bank transfer. VAT is added on top of our prices: the €250 day rate is net.",
      },
      {
        q: "Can I get a quote for a whole EP or album?",
        a: "Yes. It depends on the number of songs, how complex they are and how much production they need, but generally the more songs there are, the lower the price per song.",
      },
      {
        q: "How many songs can we record in a day?",
        a: "It depends on the style and skill of the musicians and the process involved. With a live band, up to 4 songs in a day is generally fast and successful, and more isn't usually advised. For full track production, 1 or 2 is a more realistic estimate.",
      },
      {
        q: "Is there a minimum booking length? Can I record a single demo?",
        a: "Our minimum booking is a half day (4 hours), which is enough time to record a demo.",
      },
      {
        q: "Do you offer a pre-session call or test?",
        a: `Yes! We're big fans of getting to know people and building trust and excitement before we work together. To come and see the studio before recording, email us at ${EMAIL}.`,
      },
    ],
  },
  {
    id: "studio",
    heading: "The studio",
    items: [
      {
        q: "Where is it, and how do I get there? Is there parking?",
        a: "The studio is at Frank-Zappa-Straße 16, 12681 Berlin. It's easiest to reach by the M6 tram or by car, and there's parking on site. The S7 is a 15-minute walk away.",
      },
      {
        q: "How many people fit in the live room?",
        a: "Up to 8 people comfortably. More is possible, but it gets tighter.",
      },
      {
        q: "What is the live room like?",
        a: "81 m², with windows on three of its four sides, a lounge feel, and filled with gorgeous instruments. There are photos of it on the [Studio page](/studio).",
      },
      {
        q: "How soundproof is it? Can I work loud or late?",
        a: "There are no limits on volume, or on when in the day you can play.",
      },
      {
        q: "Is there a kitchen, wifi, toilets, something to drink?",
        a: "We have drinks, bathrooms, a kitchen area and internet access. If you have specific requests, please let us know ahead of time.",
      },
      {
        q: "Can I visit before booking?",
        a: `Yes, please do! Get in touch at ${EMAIL}.`,
      },
      {
        q: "Can you recommend session musicians, a mastering engineer or a vocalist?",
        a: `Yes. Email us at ${EMAIL} with the roles you'd like filled.`,
      },
    ],
  },
  {
    id: "live-sessions",
    heading: "Live sessions",
    items: [
      {
        q: "Is every session filmed as a Live Session?",
        a: "No. Live sessions have to be arranged ahead of time, because they need different preparation, a different team and different equipment, and they're charged differently. You can watch past ones on the [Media page](/live-sessions).",
      },
      {
        q: "Can I embargo it until my release?",
        a: "Yes, that's no problem at all. The specific terms are agreed in a contract before the shoot.",
      },
      {
        q: "How are artists chosen for your channel? Is it curated or paid?",
        a: "It's paid, and it doesn't have to go on our channel if you'd rather post it directly on your own artist channel. We're open to other forms of collaboration too.",
      },
    ],
  },
  {
    id: "rights",
    heading: "Rights & trust",
    items: [
      {
        q: "Do I have to credit the studio? Can you use my session in your portfolio?",
        a: "Depending on who's in the studio on the day, we do expect to be credited for the work, and to be able to use it in our portfolio. Any exceptions have to be agreed before the session.",
      },
      {
        q: "Can I hear examples of your work or speak to past clients?",
        a: "You're more than welcome to listen through our portfolio on the [Work page](/work). If you'd like to speak to a featured client, just ask and we'll see if we can put you in touch.",
      },
    ],
  },
  {
    id: "shop",
    heading: "Shop",
    items: [
      {
        q: "How does shipping work?",
        a: "Orders usually ship within 2 to 3 working days of payment. Depending on the item, it's posted either by us or directly by the artist, so an order with several items can arrive in separate parcels. Delivery time after that depends on the destination and the postal service.",
      },
      {
        q: "Which payment methods do you take? Is it secure?",
        a: "Payments are handled entirely by Stripe, a secure payment provider, and you can pay with any card. PayPal isn't available here at the moment, but all of the records can be bought with PayPal through Bandcamp.",
      },
      {
        q: "When does my order ship? Where's my receipt?",
        a: "Orders usually ship within 2 to 3 working days. We'll email you to confirm your order, and again when it has shipped.",
      },
      {
        q: "Can I cancel or change an order, or fix my address?",
        a: `If your order hasn't shipped yet and you'd like to change your address or the order details, email us as soon as you can at ${EMAIL}.`,
      },
      {
        q: "Are prices incl. VAT?",
        a: "VAT doesn't apply to shop items: the prices on the site are what you'll be charged.",
      },
      {
        q: "Can I collect in Berlin?",
        a: "Yes. If you choose to collect in Berlin, we'll be in touch directly to arrange where, since that depends on the item and when you ordered.",
      },
    ],
  },
  {
    id: "privacy",
    heading: "Site, privacy & contact",
    items: [
      {
        q: "How do I unsubscribe? How often do you email?",
        a: "Every email has a one-click unsubscribe link that takes you off our list straight away. We only email about offers and new releases, and never more than once a week.",
      },
      {
        q: "What is the cookie banner? What does “Essential only” do? How do I delete my data?",
        a: [
          "With “Essential only”, we gather only anonymous data: roughly where visitors are viewing the site from, what device and browser they're using, and how they found the site (Instagram, Google and so on). “Accept” also lets us count return visits and how far people read, and loads Meta's pixel so we can measure our Instagram and Facebook ads.",
          "None of it is ever sold to third parties, and it's only used to improve our service. The full detail is in our [privacy notice](/impressum).",
          `If you'd like your data deleted from our storage, email us at ${EMAIL}.`,
        ],
      },
    ],
  },
];

// An answer as a list of paragraphs, whichever way it was written above.
const paragraphs = (a) => (Array.isArray(a) ? a : [a]);

// Structured data: every question and answer, for search engines and AI
// answer engines. Not visible on the page. Built from FAQ_SECTIONS, so it
// can't drift from what's shown.
const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_ORIGIN}/faq#faq`,
  url: `${SITE_ORIGIN}/faq`,
  about: { "@id": `${SITE_ORIGIN}/#studio` },
  mainEntity: FAQ_SECTIONS.flatMap((section) =>
    section.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: paragraphs(item.a).map(plainInline).join(" "),
      },
    }))
  ),
};

export default function Faq() {
  // which question is open, as "section-index"; one at a time
  const [open, setOpen] = useState(null);

  return (
    <Layout {...META} path="/faq" field="legal" jsonLd={SCHEMA}>
      <div className={s.page}>
        <div className="shell">
          <div className="sectionHead">
            <h1>{INTRO.heading}</h1>
          </div>
          <p className={`lede ${s.lede}`}>{renderInline(INTRO.lede)}</p>

          <nav className={s.jump} aria-label="FAQ sections">
            {FAQ_SECTIONS.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="label">
                {section.heading}
              </a>
            ))}
          </nav>

          {FAQ_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className={s.section}
              aria-labelledby={`${section.id}-head`}
            >
              <h2 id={`${section.id}-head`} className={`label ${s.sectionHead}`}>
                {section.heading}
              </h2>

              <ul className={s.list}>
                {section.items.map((item, i) => {
                  const key = `${section.id}-${i}`;
                  const isOpen = open === key;
                  return (
                    <li key={item.q} className={`${s.item}${isOpen ? ` ${s.open}` : ""}`}>
                      <button
                        type="button"
                        className={s.question}
                        aria-expanded={isOpen}
                        aria-controls={`faq-${key}`}
                        onClick={() => setOpen(isOpen ? null : key)}
                      >
                        <span>{item.q}</span>
                        <span className={s.plus} aria-hidden="true" />
                      </button>
                      {/* inert while closed: the answer is still in the HTML
                          for crawlers, but its links can't take keyboard focus
                          while they're out of sight */}
                      <div
                        className={s.answer}
                        id={`faq-${key}`}
                        role="region"
                        aria-label={item.q}
                        inert={!isOpen}
                      >
                        <div className={s.answerInner}>
                          {paragraphs(item.a).map((p, j) => (
                            <p key={j}>{renderInline(p)}</p>
                          ))}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}

          <div className={s.more}>
            <span>Can't find what you need?</span>
            <a href={`mailto:${EMAIL}`} className="ctaLink">
              Get in touch
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}
