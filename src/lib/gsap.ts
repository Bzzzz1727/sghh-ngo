import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const EASE_CINEMATIC = "power3.out";
export const EASE_EDITORIAL = "expo.out";

export { gsap, ScrollTrigger };
