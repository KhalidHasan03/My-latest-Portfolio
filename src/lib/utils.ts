export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const tokens = {
  bg: "#05080F",
  surface: "#0B1220",
  accent: "#22D3EE",
  accent2: "#2DD4BF",
  ink: "#E8EDF3",
  muted: "#8B94A3",
} as const;
