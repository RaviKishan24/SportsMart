import React from "react";
import { Link } from "react-router-dom";
import "./bss.css";

// Under ₹199
import u199Desktop from "../assets/bss/Under-199-Desktop.png";
import u199Tablet from "../assets/bss/Under-199-Tablet.png";
import u199Mobile from "../assets/bss/Under-199-Mobile.png";

// Under ₹399
import u399Desktop from "../assets/bss/Under-399-Desktop.png";
import u399Tablet from "../assets/bss/Under-399-Tablet.png";
import u399Mobile from "../assets/bss/Under-399-Mobile.png";

// Under ₹799
import u799Desktop from "../assets/bss/Under-799-Desktop.png";
import u799Tablet from "../assets/bss/Under-799-Tablet.png";
import u799Mobile from "../assets/bss/Under-799-Mobile.png";

// Under ₹999
import u999Desktop from "../assets/bss/Under-999-Desktop.png";
import u999Tablet from "../assets/bss/Under-999-Tablet.png";
import u999Mobile from "../assets/bss/Under-999-Mobile.png";

function Bss() {
  const items = [
    {
      desktop: u199Desktop,
      tablet: u199Tablet,
      mobile: u199Mobile,
      link: "/category/under-199",
      alt: "Under ₹199 — affordable sports accessories: skipping ropes, socks, wristbands, shuttlecocks",
    },
    {
      desktop: u399Desktop,
      tablet: u399Tablet,
      mobile: u399Mobile,
      link: "/category/under-399",
      alt: "Under ₹399 — everyday essentials: badminton rackets, water bottles, gloves, gym accessories",
    },
    {
      desktop: u799Desktop,
      tablet: u799Tablet,
      mobile: u799Mobile,
      link: "/category/under-799",
      alt: "Under ₹799 — quality sports gear: footballs, cricket bats, shoes, fitness equipment",
    },
    {
      desktop: u999Desktop,
      tablet: u999Tablet,
      mobile: u999Mobile,
      link: "/category/under-999",
      alt: "Under ₹999 — premium sports shopping: top-tier shoes, cricket kits, badminton rackets",
    },
  ];

  return (
    <section className="bss-container">
      <header className="bss-header">
        <span className="bss-kicker">Best value</span>
        <h2 className="bss-heading">Shop by Budget</h2>
        <p className="bss-subtitle">
          Premium performance gear — at prices that work for every athlete.
        </p>
      </header>

      <div className="bss-grid">
  {items.map((item) => (
    <Link to={item.link} key={item.link} className="bss-card">
      <picture>
        <source media="(max-width: 600px)" srcSet={item.mobile} />
        <source media="(max-width: 992px)" srcSet={item.tablet} />
        <img
          src={item.desktop}
          alt={item.alt}
          loading="lazy"
          decoding="async"
        />
      </picture>

      <span className="bss-cta" aria-hidden="true">
        Shop Now
        <svg
          className="bss-cta-arrow"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  ))}
</div>
    </section>
  );
}

export default Bss;