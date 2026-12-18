import { Caveat, Inter, Inter_Tight, Manrope, Oswald } from "next/font/google";

// next/font options must be literals (no spreads / shared constants).
// Variable fonts: no `weight` needed, every weight from the design (400–700) is available.
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin", "cyrillic"], display: "swap" });
const inter = Inter({ variable: "--font-inter-ui", subsets: ["latin", "cyrillic"], display: "swap" });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin", "cyrillic"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope-ui", subsets: ["latin", "cyrillic"], display: "swap" });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin", "cyrillic"], display: "swap" });

/** className that exposes the landing's font CSS variables to a subtree. */
export const homeFonts = [oswald, inter, interTight, manrope, caveat].map((f) => f.variable).join(" ");
