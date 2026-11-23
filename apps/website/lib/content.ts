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
export const bookingUrl = "https://calendly.com/fathom040/30min";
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
    id: "generative-search",
    artwork: "service-search",
    name: "Generative search",
    copy: "We look at the questions shoppers ask AI tools, check how your brand appears and improve the product information those answers draw on.",
    alt: "A brass magnifying lens with a cobalt handle singles out one ochre card in a grid of blank cream cards.",
  },
];
