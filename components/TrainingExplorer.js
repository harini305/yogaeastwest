"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const programmes = [
  {
    id: "200-hour",
    tab: "200-Hour",
    title: "Build your foundation.",
    text: "Lay the foundations to become a certified yoga teacher. Master-level instructors from India and the West equip you with the skills, confidence and understanding to share the profound benefits of yoga.",
    detail: "For dedicated practitioners and aspiring teachers",
    image: "/images/training-200.webp",
    alt: "Students learning during the 200-hour yoga teacher training",
  },
  {
    id: "300-hour",
    tab: "300-Hour",
    title: "Deepen your teaching.",
    text: "Advance your skills through a deeper exploration of yoga philosophy and technique. Refine your teaching, expand your practice and reconnect with the ancient wisdom behind yoga.",
    detail: "Advanced training for certified yoga teachers",
    image: "/images/training-300.webp",
    alt: "Advanced practice during the 300-hour yoga teacher training",
  },
];

export default function TrainingExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const programme = programmes[active];

  const onKeyDown = (event, index) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % programmes.length;
    if (event.key === "ArrowLeft") next = (index - 1 + programmes.length) % programmes.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = programmes.length - 1;
    setActive(next);
    tabs.current[next].focus();
  };

  return (
    <div className="training-explorer">
      <div className="training-tabs" role="tablist" aria-label="Teacher training programmes">
        {programmes.map((item, index) => (
          <button
            key={item.id}
            ref={(element) => { tabs.current[index] = element; }}
            id={`${item.id}-tab`}
            role="tab"
            type="button"
            aria-selected={active === index}
            aria-controls={`${item.id}-panel`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {item.tab}<span>Teacher training</span>
          </button>
        ))}
      </div>
      <div className="training-panel" id={`${programme.id}-panel`} role="tabpanel" aria-labelledby={`${programme.id}-tab`} key={programme.id}>
        <div className="training-image">
          <Image src={programme.image} alt={programme.alt} fill sizes="(max-width: 800px) 100vw, 48vw" />
        </div>
        <div className="training-copy">
          <h3>{programme.title}</h3>
          <p>{programme.text}</p>
          <p className="training-detail">{programme.detail}</p>
          <a className="button button-dark" href="#apply">Find your training</a>
        </div>
      </div>
    </div>
  );
}
