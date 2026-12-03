"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const links = [
  ["About", "#about"],
  ["Destinations", "#destinations"],
  ["Trainings", "#trainings"],
  ["Teachers", "#teachers"],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const onCancel = () => dialog.close();
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#home" aria-label="East and West Yoga home">
          <Image src="/images/logo-white.png" alt="East+West Yoga" width="190" height="60" priority />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#apply">Apply now</a>
        <button className="menu-button" type="button" aria-label="Open menu" onClick={() => dialogRef.current.showModal()}>
          <span /><span />
        </button>
      </header>
      <dialog className="mobile-menu" ref={dialogRef} aria-label="Navigation menu">
        <button className="menu-close" type="button" aria-label="Close menu" onClick={() => dialogRef.current.close()}>Close</button>
        <nav aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={() => dialogRef.current.close()}>{label}</a>
          ))}
          <a href="#apply" onClick={() => dialogRef.current.close()}>Apply for training</a>
        </nav>
      </dialog>
    </>
  );
}
