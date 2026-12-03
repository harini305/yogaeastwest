"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const places = [
  {
    name: "Ubud, Bali",
    note: "Majestic jungle & rice fields",
    text: "An immersive training sanctuary surrounded by the verdant rhythm of Ubud.",
    image: "/images/bali.webp",
    alt: "Yoga shala overlooking the jungle and rice fields of Ubud",
  },
  {
    name: "Costa Rica",
    note: "Beach & surf",
    text: "Study between ocean and rainforest, where days unfold to the rhythm of the Pacific.",
    image: "/images/costa-rica.webp",
    alt: "East+West teacher training beside the ocean in Costa Rica",
  },
  {
    name: "Koh Samui, Thailand",
    note: "Beachfront island retreat",
    text: "A beachfront setting for focused practice, deep rest and a new perspective.",
    image: "/images/thailand.webp",
    alt: "Aerial view of the beachfront island retreat in Koh Samui",
  },
];

export default function Destinations() {
  const root = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const chapters = gsap.utils.toArray(".destination-chapter");
      chapters.forEach((chapter, index) => {
        ScrollTrigger.create({
          trigger: chapter,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="destinations" id="destinations" ref={root} aria-labelledby="destinations-title">
      <div className="destination-stage">
        <div className="destination-visual" aria-hidden="true">
          {places.map((place, index) => (
            <div className={`destination-image ${active === index ? "is-active" : ""}`} key={place.name}>
              <Image src={place.image} alt="" fill sizes="65vw" />
            </div>
          ))}
          <div className="destination-title">
            <h2 id="destinations-title">Three places.<br />One transformation.</h2>
          </div>
        </div>
        <div className="destination-chapters">
          {places.map((place, index) => (
            <article className={`destination-chapter ${active === index ? "is-active" : ""}`} key={place.name}>
              <div className="destination-mobile-image">
                <Image src={place.image} alt={place.alt} fill sizes="100vw" />
              </div>
              <div>
                <p>{place.note}</p>
                <h3>{place.name}</h3>
                <p>{place.text}</p>
                <a className="text-link light" href="#trainings">Explore the trainings <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="destination-dots" aria-hidden="true">
        {places.map((place, index) => <span className={active === index ? "is-active" : ""} key={place.name} />)}
      </div>
    </section>
  );
}
