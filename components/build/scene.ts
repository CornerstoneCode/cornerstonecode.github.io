export type Frame = {
  /** Fractions of the hero frame, 0 to 1. */
  x: number;
  y: number;
  w: number;
  h: number;
};

export const desktopWindow: Frame = { x: 0.08, y: 0.13, w: 0.58, h: 0.7 };
export const desktopPhone: Frame = { x: 0.64, y: 0.32, w: 0.28, h: 0.54 };
export const mobilePhone: Frame = { x: 0.18, y: 0.05, w: 0.64, h: 0.88 };

export const CHART_HEIGHTS = [0.42, 0.66, 0.5, 0.78, 0.58, 0.94, 0.72] as const;
