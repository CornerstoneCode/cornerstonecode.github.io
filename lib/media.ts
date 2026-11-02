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
    alt: "Close-up of hands typing at a keyboard while code glows on a monitor.",
  },
  build: {
    poster: "/media/build.webp",
    mp4: "/media/build-1080.mp4",
    mp4Mobile: "/media/build-720.mp4",
    webmMobile: "/media/build-720.webm",
    alt: "Hands typing at a bright desk beside a monitor.",
  },
  connect: {
    poster: "/media/connect.webp",
    mp4: "/media/connect-1080.mp4",
    mp4Mobile: "/media/connect-720.mp4",
    webmMobile: "/media/connect-720.webm",
    alt: "Glowing fiber-optic strands against a dark field.",
  },
  modernize: {
    poster: "/media/modernize.webp",
    mp4: "/media/modernize-1080.mp4",
    mp4Mobile: "/media/modernize-720.mp4",
    webmMobile: "/media/modernize-720.webm",
    alt: "A vintage desktop computer on display.",
  },
  lead: {
    poster: "/media/lead.webp",
    mp4: "/media/lead-1080.mp4",
    mp4Mobile: "/media/lead-720.mp4",
    webmMobile: "/media/lead-720.webm",
    alt: "People planning together at an office whiteboard.",
  },
  about: {
    poster: "/media/about.webp",
    mp4: "/media/about-1080.mp4",
    mp4Mobile: "/media/about-720.mp4",
    webmMobile: "/media/about-720.webm",
    alt: "An architect reviewing drawings and a model at a studio desk.",
  },
} as const satisfies Record<string, Clip>;

export const cornerstoneStill = {
  src: "/media/cornerstone.webp",
  alt: "Hands holding architectural drawings and a photograph of a building over a desk.",
};
