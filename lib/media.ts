export type Clip = {
  poster: string;
  mp4: string;
  mp4Mobile: string;
  webm?: string;
  webmMobile?: string;
  alt: string;
};

export const clips = {
  hero: {
    poster: "/media/hero.webp",
    mp4: "/media/hero-1080.mp4",
    mp4Mobile: "/media/hero-720.mp4",
    webm: "/media/hero-1080.webm",
    webmMobile: "/media/hero-720.webm",
    alt: "A small team gathered around a table, working through papers and a screen together.",
  },
  build: {
    poster: "/media/build.webp",
    mp4: "/media/build-1080.mp4",
    mp4Mobile: "/media/build-720.mp4",
    webmMobile: "/media/build-720.webm",
    alt: "Hands drafting a plan with a pencil and a wooden ruler.",
  },
  connect: {
    poster: "/media/connect.webp",
    mp4: "/media/connect-1080.mp4",
    mp4Mobile: "/media/connect-720.mp4",
    webmMobile: "/media/connect-720.webm",
    alt: "Network cables and indicator lights inside a server rack.",
  },
  modernize: {
    poster: "/media/modernize.webp",
    mp4: "/media/modernize-1080.mp4",
    mp4Mobile: "/media/modernize-720.mp4",
    webmMobile: "/media/modernize-720.webm",
    alt: "A hand carefully finishing the rim of a clay form.",
  },
  lead: {
    poster: "/media/lead.webp",
    mp4: "/media/lead-1080.mp4",
    mp4Mobile: "/media/lead-720.mp4",
    webmMobile: "/media/lead-720.webm",
    alt: "Four colleagues working through a plan with markers and notes.",
  },
  about: {
    poster: "/media/about.webp",
    mp4: "/media/about-1080.mp4",
    mp4Mobile: "/media/about-720.mp4",
    webmMobile: "/media/about-720.webm",
    alt: "An architect reviewing drawings and a model at a studio desk.",
  },
  ai: {
    poster: "/media/ai.webp",
    mp4: "/media/ai-720.mp4",
    mp4Mobile: "/media/ai-720.mp4",
    webm: "/media/ai-720.webm",
    webmMobile: "/media/ai-720.webm",
    alt: "Close view of a screen reflected in a person's glasses.",
  },
} as const satisfies Record<string, Clip>;

export const cornerstoneStill = {
  src: "/media/cornerstone.webp",
  alt: "Hands holding architectural drawings and a photograph of a building over a desk.",
};

export const birminghamStill = {
  src: "/media/birmingham.webp",
  alt: "Aerial view of downtown Birmingham, Alabama, in late-day light.",
};
