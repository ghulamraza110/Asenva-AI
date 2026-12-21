/** One place for names, links and anything read from the environment. */
const trim = (v: string | undefined) => (v ?? "").trim();

export const site = {
  name: "Asenva AI",
  tagline: "Smarter Kitchens. Safer Food. AI-Powered Compliance.",
  repo: "https://github.com/ghulamraza110/Asenva-AI",
  contactEmail: trim(import.meta.env.VITE_CONTACT_EMAIL),
  contactEndpoint: trim(import.meta.env.VITE_CONTACT_ENDPOINT),
  apiUrl: trim(import.meta.env.VITE_API_URL),
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/product", label: "Product" },
  { to: "/technology", label: "Technology" },
  { to: "/industries", label: "Industries" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

export const pages: PageMeta[] = [
  {
    path: "/",
    title: "Asenva AI | AI hygiene and PPE monitoring for commercial kitchens",
    description:
      "Asenva AI watches kitchen video for missing aprons, gloves, hairnets and masks, and for phones in use. Every confirmed violation is logged with a screenshot.",
  },
  {
    path: "/product",
    title: "Product | Asenva AI",
    description:
      "How Asenva AI works: person and PPE detection, ByteTrack worker IDs, a ten-frame confirmation rule, and a violation log with evidence.",
  },
  {
    path: "/demo",
    title: "Monitoring demo | Asenva AI",
    description:
      "Replay a recorded Asenva AI session: real model output on test footage, with worker status, violation log and evidence frames.",
  },
  {
    path: "/technology",
    title: "Technology | Asenva AI",
    description:
      "Inside the Asenva AI pipeline: a custom-trained YOLOv8 PPE model, YOLOv11 person and phone detection, ByteTrack, OpenCV and PyTorch.",
  },
  {
    path: "/industries",
    title: "Industries | Asenva AI",
    description:
      "Where automated hygiene monitoring fits: restaurants, hotels, commercial kitchens, catering, food manufacturing and institutional kitchens.",
  },
  {
    path: "/about",
    title: "About | Asenva AI",
    description:
      "Why we are building Asenva AI, the food safety problem behind it, and where the project stands today.",
  },
  {
    path: "/contact",
    title: "Request a demo | Asenva AI",
    description: "Tell us about your kitchen and ask for a walkthrough of Asenva AI.",
  },
];

export const notFoundMeta: PageMeta = {
  path: "/404",
  title: "Page not found | Asenva AI",
  description: "This page does not exist.",
};
