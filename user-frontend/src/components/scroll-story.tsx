"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, inView, stagger } from "motion";
import Lenis from "lenis";

export function ScrollStory({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const story = root.current!;
    const product = story.querySelector<HTMLElement>(".product")!;
    const care = story.querySelector<HTMLElement>(".care-stop")!;
    const range = story.querySelector<HTMLElement>(".range")!;
    const target = story.querySelector<HTMLElement>(".landing")!;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      story.classList.add("moving");
      const scroll = new Lenis({ duration: 1, smoothWheel: true });
      const tick = (time: number) => scroll.raf(time * 1000);
      gsap.ticker.add(tick);
      scroll.on("scroll", ScrollTrigger.update);

      // Measure the stationary parent so refreshes never include the bottle's own transform.
      const center = (el: HTMLElement, axis: "x" | "y") => {
        const rect = el.getBoundingClientRect();
        return axis === "x"
          ? rect.left + rect.width / 2
          : rect.top + rect.height / 2;
      };
      const bottle = product.querySelector(".bottle")!;
      const pose = (stop: HTMLElement, rotation: number) => ({
        y: () => center(stop, "y") - center(product, "y"),
        rotation,
        scale: () =>
          Math.min(
            1,
            (stop.clientHeight * 0.8) / product.clientHeight,
            (stop.clientWidth * 0.68) / product.clientWidth,
          ),
        ease: "power1.inOut",
      });

      const journey = gsap.timeline({
        defaults: { duration: 1 },
        scrollTrigger: {
          trigger: story,
          start: "top top",
          endTrigger: target,
          end: "center 32%",
          scrub: 0.32,
          invalidateOnRefresh: true,
        },
      });
      // Move sideways early so the bottle clears the text before descending.
      journey
        .to(bottle, {
          x: () => center(care, "x") - center(product, "x"),
          ease: "power2.out",
        })
        .to(bottle, pose(care, -10), "<")
        // Cross in the padding between sections, clear of both blocks of text.
        .to(bottle, {
          y: () => range.getBoundingClientRect().top - center(product, "y"),
          scale: () =>
            Math.min(
              0.52,
              (parseFloat(getComputedStyle(range).paddingTop) * 1.5) /
                product.clientHeight,
            ),
          rotation: 0,
          duration: 0.34,
          ease: "power1.in",
        })
        .to(bottle, {
          x: () => center(target, "x") - center(product, "x"),
          duration: 0.32,
          ease: "power1.inOut",
        })
        .to(bottle, {
          ...pose(target, 8),
          duration: 0.34,
          ease: "power1.out",
        });

      gsap.to(product.querySelectorAll("i"), {
        y: (i) => (i % 2 ? 95 : -80),
        rotation: "+=65",
        opacity: 0,
        scrollTrigger: {
          trigger: story,
          start: "top top",
          end: "+=320",
          scrub: true,
        },
      });

      const cards = story.querySelectorAll<HTMLElement>(".services a");
      let reveal: ReturnType<typeof animate> | undefined;
      const stop = inView(story.querySelector(".services")!, () => {
        reveal = animate(
          cards,
          { opacity: [0.4, 1], y: [24, 0] },
          { duration: 0.5, delay: stagger(0.08) },
        );
      });
      return () => {
        stop();
        reveal?.cancel();
        gsap.ticker.remove(tick);
        scroll.destroy();
        story.classList.remove("moving");
      };
    });
    return () => media.revert();
  }, []);
  return (
    <div className="story" ref={root}>
      {children}
    </div>
  );
}
