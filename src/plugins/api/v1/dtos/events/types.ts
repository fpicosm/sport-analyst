export const WinnerCodes = {
  HOME: 1,
  AWAY: 2,
  NONE: 3,
} as const;

export type WinnerCode = (typeof WinnerCodes)[keyof typeof WinnerCodes];
