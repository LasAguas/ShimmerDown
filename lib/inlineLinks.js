// Links inside plain copy strings, so FAQ answers (and the /llm page) can stay
// plain text you edit by hand.
//
// Two things become links:
//   [Work page](/work)            Markdown-style: [text](address)
//   shimmerdownstudio@gmail.com   any email address, on its own
//
// Everything else is left exactly as written. /llms.txt uses the same strings
// as Markdown, which is why the syntax is Markdown's.
import Link from "next/link";

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;

// The copy as React nodes. Internal paths go through next/link; mailto and
// outside addresses are plain anchors.
export function renderInline(text) {
  const out = [];
  let last = 0;
  let m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [whole, label, href, email] = m;
    const key = `${m.index}-${whole}`;
    if (email) {
      out.push(
        <a key={key} href={`mailto:${email}`}>
          {email}
        </a>
      );
    } else if (href.startsWith("/")) {
      out.push(
        <Link key={key} href={href}>
          {label}
        </Link>
      );
    } else {
      out.push(
        <a key={key} href={href} target="_blank" rel="noreferrer noopener">
          {label}
        </a>
      );
    }
    last = m.index + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// The copy as plain text: "[Work page](/work)" → "Work page". For the
// structured data, where search engines want the words, not the markup.
export function plainInline(text) {
  return text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");
}

// The copy as Markdown with every link made absolute, for /llms.txt — a
// relative "/work" means nothing once the text has left the site.
export function markdownInline(text, origin) {
  return text.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_, label, path) => `[${label}](${origin}${path})`);
}
