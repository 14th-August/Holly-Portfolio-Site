import { Do_Hyeon, Gothic_A1, Montserrat, Source_Sans_3 } from "next/font/google";

/* Everything below the header. Variable font, so every weight is available. */
export const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
});

/* Korean gothic for the header links, and the specialties line beside the
   landing page photo. */
export const gothic = Gothic_A1({
  weight: ["600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-gothic",
});

/* Logo lettering, also used for section headings and the services text. */
export const montserrat = Montserrat({
  weight: ["500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

/* Korean text in the logo. Not preloaded because next/font can only preload
   its Latin characters. */
export const doHyeon = Do_Hyeon({
  weight: "400",
  preload: false,
  display: "swap",
  variable: "--font-do-hyeon",
});
