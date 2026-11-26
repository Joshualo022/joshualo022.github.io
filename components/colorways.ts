export type Tier = "Common" | "Rare" | "Legendary" | "Mythic";

export type Colorway = {
  id: string;
  name: string;
  tier: Tier;
  /** Chance of dropping, in percent. All weights add up to 100. */
  weight: number;
  /** Cup colors from top (lit) to bottom (shadow). Rainbow uses more stops. */
  cup: string[];
  rim: string;
};

export const COLORWAYS: Colorway[] = [
  { id: "black", name: "Black", tier: "Common", weight: 17, cup: ["#3A3A3A", "#2B2B2B", "#1C1C1C"], rim: "#555555" },
  { id: "carolina", name: "Carolina", tier: "Common", weight: 17, cup: ["#8DBBDB", "#7BAFD4", "#6596BA"], rim: "#4E7A9B" },
  { id: "blush", name: "Blush", tier: "Common", weight: 17, cup: ["#F9B3CF", "#F2A0C1", "#DC88AB"], rim: "#B8668A" },
  { id: "sage", name: "Sage", tier: "Common", weight: 17, cup: ["#B5CDB0", "#9DBF97", "#86A880"], rim: "#62845C" },
  { id: "blue-pink", name: "Blue and pink", tier: "Rare", weight: 9, cup: ["#8DBBDB", "#7BAFD4", "#6596BA"], rim: "#F2A0C1" },
  { id: "mint-lilac", name: "Mint and lilac", tier: "Rare", weight: 9, cup: ["#A8E3CC", "#8FD6BA", "#76C0A3"], rim: "#B9A3E3" },
  { id: "sunset", name: "Sunset", tier: "Rare", weight: 9, cup: ["#FFC58A", "#F7A072", "#E5795F"], rim: "#C9506A" },
  {
    id: "rainbow",
    name: "Rainbow",
    tier: "Legendary",
    weight: 4,
    cup: ["#F59A93", "#F4C977", "#7CCFAE", "#7EA8E6", "#A88BD9"],
    rim: "#2B2B2B",
  },
  { id: "gold", name: "Gold", tier: "Mythic", weight: 1, cup: ["#E2C77E", "#C9A85A", "#A88A43"], rim: "#7A6330" },
];

export function rollColorway(): Colorway {
  let r = Math.random() * 100;
  for (const c of COLORWAYS) {
    r -= c.weight;
    if (r < 0) return c;
  }
  return COLORWAYS[0];
}
