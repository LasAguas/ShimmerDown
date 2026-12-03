// ---------------------------------------------------------------------------
// /store — the shop. Tabs per category, then the goods.
//
// The shop itself is components/Storefront.js; this page is the frame around
// it and the words on it.
//
// Products, prices, photos and stock all live in the DASHBOARD
// (Admin → Webstore), not here. To file a product under a category tab, tag
// it there — the product's own tags and its variants' tags both count. See
// lib/categories.js.
//
// The look is the client's October mockup (Mockups/Store.dc.html): the red-sun
// theme, the category rail restyled as its slim "artist drawers", and a faint
// ring figure bleeding off the left edge. Its knobs are at the top of
// store.module.css.
// ---------------------------------------------------------------------------
import Layout from "../components/Layout";
import Storefront from "../components/Storefront";
import SunRings from "../components/SunRings";
import { catalogueForStaticProps } from "../lib/catalogue";
import { shipsOn } from "../lib/preorder";
import { SITE_ORIGIN } from "../lib/site";
import s from "../styles/store.module.css";

const META = {
  title: "Merch",
  description:
    "Merch from Shimmer Down Studios in Berlin and the artists who record here. Browse the shop and order online.",
};

const INTRO = {
  // the page's number — Home is 01, then the menu in order
  num: "06",
  heading: "Record Store",
};

// The ring figure runs the page's red-sun ramp inside out — pale outside,
// dark in — the mockup's own, so it reads as a sun going down behind the page.
const RINGS = [7, 6, 5, 4, 3, 2, 1].map((n) => `var(--t${n})`);

// The catalogue is baked into the page and refreshed every minute, so the
// products are in the HTML a crawler reads (and the markup below can describe
// them) instead of only appearing once the browser has fetched them. The shop
// still asks /api/store/resolve on load, so stock is live — see Storefront.js.
export async function getStaticProps() {
  const catalogue = await catalogueForStaticProps();
  return { props: { catalogue }, revalidate: 60 };
}

// Product markup, built from the same data the cards draw. Prices are the
// display prices (the dashboard re-prices at checkout); stock comes from
// `availability`, where no entry means unlimited. A product with sizes gets
// one offer per size so a sold-out size doesn't mark the whole thing sold out.
const eur = (cents) => ((cents || 0) / 100).toFixed(2);
const stockUrl = (inStock) =>
  `https://schema.org/${inStock ? "InStock" : "OutOfStock"}`;

function productSchema(p, availability) {
  const a = availability?.[p.id];
  // A pre-order that's still available is PreOrder, with the date it starts
  // shipping; sold out stays sold out. Coming soon can't be bought yet and has
  // no date to give, so every offer on it is OutOfStock until the dashboard
  // flips it.
  const offer = (price_cents, hasStock, name, shipsOn) => {
    const inStock = hasStock && !p.coming_soon;
    return {
      "@type": "Offer",
      ...(name ? { name } : {}),
      price: eur(price_cents),
      priceCurrency: "EUR",
      availability:
        shipsOn && inStock ? "https://schema.org/PreOrder" : stockUrl(inStock),
      ...(shipsOn && inStock ? { availabilityStarts: shipsOn } : {}),
      url: `${SITE_ORIGIN}/shop`,
    };
  };

  // One variant isn't a choice, so it's a plain offer, not a named one.
  const offers = p.has_variants && p.variants?.length > 1
    ? p.variants.map((v) => {
        const left = a?.variants?.[v.name];
        return offer(v.price_cents ?? p.price_cents, left == null || left > 0, v.name, shipsOn(v));
      })
    : p.has_variants && p.variants?.length === 1
      ? offer(
          p.variants[0].price_cents ?? p.price_cents,
          a?.variants?.[p.variants[0].name] == null || a.variants[p.variants[0].name] > 0,
          undefined,
          shipsOn(p.variants[0])
        )
      : offer(p.price_cents, a?.remaining == null || a.remaining > 0, undefined, shipsOn(p));

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    ...(p.description ? { description: p.description } : {}),
    ...(p.images?.length ? { image: p.images } : {}),
    offers,
  };
}

export default function Store({ catalogue }) {
  const schemas = (catalogue?.products || []).map((p) =>
    productSchema(p, catalogue.availability)
  );

  return (
    <Layout
      {...META}
      path="/shop"
      field="none"
      theme="shop"
      flushFooter
      jsonLd={schemas.length ? schemas : undefined}
    >
      <div className={s.page}>
        <SunRings className={s.rings} ramp={RINGS} bg="var(--paper)" />

        <div className={`shell ${s.content}`}>
          <div className={`numHead ${s.head}`}>
            <span className="num">{INTRO.num}</span>
            <h1>{INTRO.heading}</h1>
          </div>

          <Storefront initial={catalogue} />
        </div>
      </div>
    </Layout>
  );
}
