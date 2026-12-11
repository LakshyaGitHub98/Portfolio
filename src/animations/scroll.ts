import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function buildScrollAnimations(): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.utils.toArray<HTMLElement>(".project-flow").forEach((flow) => {
      gsap.from(flow, {
        y: 12,
        duration: 0.45,
        ease: "power2.out",
        scrollTrigger: { trigger: flow, start: "top 95%", once: true },
      });
    });
  });
  return () => media.revert();
}
