import type { IconType } from "react-icons";
import {
  FiCopy,
  FiLayers,
  FiMousePointer,
  FiZap,
} from "react-icons/fi";

export const CHROME_STORE_URL =
  "https://chromewebstore.google.com/detail/which-font/bkjnfjfgcpmiifbmlmcfljigdbmkhppl";

export const CHROME_STORE_REVIEWS_URL = `${CHROME_STORE_URL}/reviews`;

export const FIREFOX_ADDONS_URL =
  "https://addons.mozilla.org/en-US/firefox/addon/whichfont/";

export type StoreLink = {
  id: "chrome" | "firefox";
  label: string;
  href: string;
  badgeSrc: string;
  badgeSrcLight?: string;
  alt: string;
};

export const storeLinks: StoreLink[] = [
  {
    id: "chrome",
    label: "Chrome Web Store",
    href: CHROME_STORE_URL,
    badgeSrc: "/badges/chrome-web-store.svg",
    badgeSrcLight: "/badges/chrome-web-store-light.svg",
    alt: "Available in the Chrome Web Store",
  },
  {
    id: "firefox",
    label: "Firefox Add-ons",
    href: FIREFOX_ADDONS_URL,
    badgeSrc: "/badges/firefox-addons.svg",
    alt: "Get it on Firefox Add-ons",
  },
];

export const SITE_URL = "https://whichfont.hagersew.com";

export const HAGERSEW_URL = "https://hagersew.com";
export const PRIVACY_URL = "/privacy-policy/";
export const CONTACT_EMAIL = "hello@whichfont.hagersew.com";

export const navLinks = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Showcase", href: "#showcase" },
];

export type Feature = {
  title: string;
  description: string;
  icon: IconType;
};

export const features: Feature[] = [
  {
    title: "Name That Font, Instantly",
    description:
      "Hover any text and get its font family, weight, size, spacing, and color — no devtools spelunking required.",
    icon: FiZap,
  },
  {
    title: "A Delightful Floating Inspector",
    description:
      "A tidy popup card serves up every typography detail in a clean, glanceable layout that stays out of your way.",
    icon: FiLayers,
  },
  {
    title: "Built for Modern Workflows",
    description:
      "Made for frontend developers, UI engineers, and product designers who sweat the typographic details.",
    icon: FiMousePointer,
  },
  {
    title: "Copy CSS in One Click",
    description:
      "Grab font styles, colors, spacing, and computed CSS values straight to your clipboard. Paste and ship.",
    icon: FiCopy,
  },
];

export const howItWorksSteps = [
  {
    id: 1,
    label: "Activate from toolbar",
    description:
      "One click on the Which Font? icon and you're in inspection mode.",
  },
  {
    id: 2,
    label: "Hover any element",
    description:
      "Glide over any text and watch it light up with a glowing outline.",
  },
  {
    id: 3,
    label: "Click to inspect",
    description:
      "Click to pop open the floating inspector with the full type specimen.",
  },
];

export type TypographyProperty = {
  label: string;
  value: string;
  cssKey: string;
};

export const typographyProperties: TypographyProperty[] = [
  { label: "Font Family", value: "Inter, sans-serif", cssKey: "font-family" },
  { label: "Font Size", value: "14px", cssKey: "font-size" },
  { label: "Font Weight", value: "400", cssKey: "font-weight" },
  { label: "Line Height", value: "1.5", cssKey: "line-height" },
  { label: "Letter Spacing", value: "-0.01em", cssKey: "letter-spacing" },
  { label: "Color", value: "#18181b", cssKey: "color" },
  { label: "Padding", value: "12px 16px", cssKey: "padding" },
  { label: "Border Radius", value: "8px", cssKey: "border-radius" },
  {
    label: "CSS Selector",
    value: "h1.hero-title",
    cssKey: "selector",
  },
];

export const cssSnippet = `font-family: 'Inter', sans-serif;
font-size: 14px;
font-weight: 400;
line-height: 1.5;
letter-spacing: -0.01em;
color: #18181b;`;

export const showcaseBullets = [
  "A floating inspector that never gets in your way",
  "Computed typography values you can actually trust",
  "One-click copy for CSS, colors, and spacing",
];

export const stats = [
  { value: "5.0", label: "Store rating" },
  { value: "100%", label: "Free" },
  { value: "0", label: "Data collected" },
];

/** Real user reviews from the Chrome Web Store. */
export const testimonials = [
  {
    quote:
      "Very clean, does what it says it does, and straightforward UX for multiple font inspection overlays.",
    author: "Ismael Kedir",
    role: "Chrome Web Store review · Jun 2026",
  },
  {
    quote:
      "I love how this helps me quickly understand how other websites are designed and built. It's easy to use, the UI looks great, and it's been really useful for both design inspiration and development.",
    author: "samuel hadush",
    role: "Chrome Web Store review · Jun 2026",
  },
];

export const demoInspectData = {
  tagName: "span",
  className: "line-clamp-5 text-sm leading-relaxed",
  typography: {
    family: "Roboto, Helvetica, Arial, sans-serif",
    size: "14px",
    weight: "400",
    style: "normal",
    lineHeight: "1.5",
    letterSpacing: "normal",
  },
};

export const heroDemoInspectData = {
  tagName: "h1",
  className: "hero-title text-4xl font-bold",
  typography: {
    family: "Inter, sans-serif",
    size: "36px",
    weight: "700",
    style: "normal",
    lineHeight: "1.1",
    letterSpacing: "-0.02em",
  },
};
