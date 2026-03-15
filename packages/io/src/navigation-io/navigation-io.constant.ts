/** Navigation stack operation. */
export const NavigationType = {
  PUSH: 'PUSH',
  REPLACE: 'REPLACE',
  POP: 'POP',
} as const;

export type NavigationTypeValue = (typeof NavigationType)[keyof typeof NavigationType];
/** Backward-compat alias. */
export type NavigationType = NavigationTypeValue;
