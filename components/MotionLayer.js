"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function MotionLayer() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-line > span", { yPercent: 110, duration: 0.9, stagger: 0.11 })
        .from(".hero-lower", { y: 24, opacity: 0, duration: 0.7 }, 0.3)
        .from(".hero-facts", { opacity: 0, duration: 0.6 }, 0.55);

      gsap.to("[data-hero-media]", {
        scale: 1.02,
        duration: 9,
        ease: "sine.inOut",
        force3D: true,
      });

      gsap.to("[data-hero-media]", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      gsap.to("[data-hero-content]", {
        y: -40,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "20% top", end: "65% top", scrub: true },
      });

      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(element, {
          y: 24,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 82%", once: true },
        });
      });

      gsap.fromTo("[data-unmask]",
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: "[data-unmask]", start: "top 85%", once: true },
        }
      );

      gsap.from(".teacher", {
        x: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power2.out",
        scrollTrigger: { trigger: "[data-teacher-list]", start: "top 78%", once: true },
      });
    });

    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray("[data-parallax]").forEach((image) => {
        gsap.fromTo(image, { yPercent: -5 }, {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: image.closest("[data-parallax-frame]"),
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad, { once: true });
    document.fonts.ready.then(onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      mm.revert();
    };
  });

  return null;
}
