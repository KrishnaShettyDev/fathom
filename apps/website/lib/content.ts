import type { ArtworkName } from "./artworks";
interface Project {
  name: string;
  caption: string;
  url: string;
  image?: string;
  width?: number;
  height?: number;
  alt?: string;
  category?: string;
  artwork?: ArtworkName;
  artworkAlt?: string;
}
export const bookingUrl = "https://cal.com/fathom-0k6zpk/30min";
export const contactEmail = "fathom040@gmail.com";
export const siteUrl = "https://fathom-lac.vercel.app";
export const projects: Project[] = [
  {
    name: "Secrets by B",
    artwork: "work-fashion",
    artworkAlt:
      "Conceptual fashion study: coral drapery suspended between sculptural limestone walls, with a single oversized pearl.",
    caption:
      "A Norwegian fashion and jewellery label. Explore the collections.",
    url: "https://secretsbyb.com",
    image: "secrets-by-b",
    width: 1600,
    height: 1067,
    alt: "Secrets by B collection photography: two models in brown dresses in a richly patterned room.",
    category: "Fashion & jewellery",
  },
  {
    name: "SOFTR",
    artwork: "work-water",
    artworkAlt:
      "Conceptual bath-water study: a blue glass vessel, folded ivory towel and blank sachet in refracted sunlight.",
    caption:
      "Our own bath-water care brand. A sachet, a bucket and a product story that starts with how to use it.",
    url: "https://softrshop.com",
    image: "softr",
    width: 724,
    height: 724,
    alt: "SOFTR’s real blue bath-water softener box and matching sachet.",
    category: "Studio venture",
  },
  {
    name: "Utroligsalven",
    artwork: "work-botanical",
    artworkAlt:
      "Conceptual customer-story study: an open ivory guestbook, terracotta ribbon and honey glass paperweight.",
    caption:
      "A Norwegian skincare brand with a guestbook of customer experiences.",
    url: "https://utroligsalven.no/",
    category: "Skincare & customer experience",
  },
  {
    name: "Norsk Uniform",
    artwork: "work-tailoring",
    artworkAlt:
      "Conceptual workwear study: a folded navy jacket, brass measuring square and ivory buttons viewed from above.",
    caption:
      "Uniforms and workwear organised around the professions that wear them.",
    url: "https://www.norskuniform.no",
  },
  {
    name: "Indigo-Oslo",
    artwork: "work-oslo",
    artworkAlt:
      "An imagined Oslo boutique in miniature, with a pale-blue doorway and coral garment on a terracotta stage.",
    caption: "A multibrand fashion boutique on Fossveien in Oslo.",
    url: "https://www.indigoslo.no/",
  },
  {
    name: "My1ofNorway",
    artwork: "work-family",
    artworkAlt:
      "Conceptual family-products study: butter-yellow, coral and ivory ceramic bowls with a blue textile and wooden spoon.",
    caption:
      "Feeding essentials, personalised textiles and everyday products for families.",
    url: "https://my1ofnorway.no/",
  },
  {
    name: "Medikomp",
    caption:
      "Medical compression garments with a catalogue organised by customer need.",
    url: "https://www.medikomp.no/",
  },
];
export const services: {
  id: string;
  name: string;
  copy: string;
  alt: string;
  artwork: ArtworkName;
}[] = [
  {
    id: "storefront-design",
    artwork: "service-storefront",
    name: "Storefront design",
    copy: "We design and build Shopify stores around the way people choose. Collections help them browse. Product pages give them the detail they came for.",
    alt: "An exploded miniature storefront with floating ivory shelves, olive terrazzo and an amber wall.",
  },
  {
    id: "conversion-optimisation",
    artwork: "service-conversion",
    name: "Conversion optimisation",
    copy: "We follow a shopper from landing page to checkout, find where the decision gets difficult and improve that part of the store.",
    alt: "Two ivory shoes on a timber stool beside a rust curtain, with one shoe moved forward to suggest a choice.",
  },
  {
    id: "seo-geo",
    artwork: "service-search",
    name: "SEO & GEO",
    copy: "We make your store easier to find on Google and in AI answers: clean technical foundations, clearer product information and the questions shoppers actually ask.",
    alt: "A brass magnifying lens with a cobalt handle singles out one ochre card in a grid of blank cream cards.",
  },
];

export const marketingChannels: {
  id: string;
  name: string;
  tagline: string;
  copy: string;
  includes: string[];
  artwork?: ArtworkName;
  artworkAlt?: string;
}[] = [
  {
    id: "ugc",
    artwork: "marketing-ugc",
    artworkAlt:
      "Conceptual creator-content study: a plaster hand holds an amber serum bottle up inside a brass ring light, beside a blank ivory phone-shaped slab on a stand.",
    name: "UGC content",
    tagline: "Real people, real products",
    copy: "Creator-style videos and photos that show your product in someone’s hands. Made for ads, product pages and social.",
    includes: [
      "Creator briefs and hooks",
      "Unboxing, demo and review formats",
      "Cut-downs for Reels, Stories and Shorts",
      "Usage rights agreed in writing",
    ],
  },
  {
    id: "meta-ads",
    name: "Meta Ads",
    tagline: "Facebook and Instagram",
    copy: "Campaigns built around your catalogue and creative, so new shoppers see your products in the feed and returning visitors come back.",
    includes: [
      "Pixel, Conversions API and catalogue checks",
      "Prospecting and retargeting structure",
      "Creative testing with UGC and product shots",
      "Plain reporting on spend and sales",
    ],
  },
  {
    id: "google-ads",
    name: "Google Ads",
    tagline: "Search, Shopping and Performance Max",
    copy: "Show up when people search for what you sell. We connect your product feed, campaigns and landing pages.",
    includes: [
      "Merchant Center feed and product data",
      "Shopping and Performance Max setup",
      "Search campaigns for high-intent queries",
      "Conversion tracking you can verify",
    ],
  },
];

export const searchPillars: {
  id: string;
  name: string;
  copy: string;
  includes: string[];
}[] = [
  {
    id: "seo",
    name: "SEO",
    copy: "Rank for the searches that lead to a purchase. We fix what stops Google from understanding your store, then improve the pages that matter.",
    includes: [
      "Technical audit: crawling, indexing and site speed",
      "Collection and product page content",
      "Structured data for products and reviews",
      "Internal linking and site structure",
    ],
  },
  {
    id: "generative-search",
    name: "GEO",
    copy: "Be part of the answer when shoppers ask ChatGPT, Gemini or Perplexity. We check how your brand appears and improve the information those answers draw on.",
    includes: [
      "A fixed set of real shopper questions",
      "Your brand against agreed competitors",
      "Sources behind each answer, dated",
      "A prioritised list of content fixes",
    ],
  },
];
