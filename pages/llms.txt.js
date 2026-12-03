// /llms.txt — the studio in plain Markdown for language models, following the
// llms.txt convention (llmstxt.org): a title, a one-paragraph summary in a
// blockquote, then headed sections of facts and links.
//
// NOTHING TO EDIT HERE. Every word comes from pages/llm.js (the facts),
// pages/faq.js (the questions), pages/live-sessions.js (the films) and
// pages/work.js (the records), so it always matches /llm and /faq.
//
// A page rather than a file in /public for the same reason as robots.txt:
// every link has to be absolute, and the origin lives in lib/site.js.
import { SITE_ORIGIN, SITE_NAME } from "../lib/site";
import { markdownInline } from "../lib/inlineLinks";

export async function getServerSideProps({ res }) {
  const { UPDATED, SUMMARY, ETHOS, KEY_FACTS, SERVICES, ROOMS, PAGES } = await import("./llm");
  const { FAQ_SECTIONS } = await import("./faq");
  const { FILMS } = await import("./live-sessions");
  const { MIXING, TRACKING } = await import("./work");

  const md = (text) => markdownInline(text, SITE_ORIGIN);
  const facts = (items) => items.map(({ term, text }) => `- ${term}: ${md(text)}`);
  const credit = (r) => `- ${r.title}, ${r.artist} (${r.meta.replace(/\s*·\s*/g, ", ")})`;

  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SUMMARY}`,
    "",
    `“${ETHOS}”`,
    "",
    `Last updated: ${UPDATED}. The same content as a web page: ${SITE_ORIGIN}/llm`,
    "",
    "## Key facts",
    "",
    ...facts(KEY_FACTS),
    "",
    "## Services",
    "",
    ...SERVICES.map((line) => `- ${md(line)}`),
    "",
    "## The rooms",
    "",
    ...facts(ROOMS),
    "",
    "## Live sessions",
    "",
    ...FILMS.map((f) => `- [${f.title}, ${f.artist}](${f.url}): ${f.note}`),
    "- [Full archive on YouTube](https://www.youtube.com/@shimmerdownstudios)",
    "",
    "## Selected work",
    "",
    "Tracked at the studio:",
    "",
    ...TRACKING.map(credit),
    "",
    "Mixed at the studio:",
    "",
    ...MIXING.map(credit),
    "",
    "## Questions and answers",
    "",
    ...FAQ_SECTIONS.flatMap((section) => [
      `### ${section.heading}`,
      "",
      ...section.items.flatMap((item) => [
        `**${item.q}**`,
        "",
        ...(Array.isArray(item.a) ? item.a : [item.a]).flatMap((p) => [md(p), ""]),
      ]),
    ]),
    "## Pages",
    "",
    ...PAGES.map((p) => `- [${p.label}](${SITE_ORIGIN}${p.href}): ${p.text}`),
    `- [Impressum and privacy](${SITE_ORIGIN}/impressum): legal notice and privacy policy`,
    "",
  ];

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.write(lines.join("\n"));
  res.end();
  return { props: {} };
}

export default function LlmsTxt() {
  return null;
}
