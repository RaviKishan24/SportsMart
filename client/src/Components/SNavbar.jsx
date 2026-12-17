import React, { useRef } from "react";
import { Link } from "react-router-dom";
import "./SNavbar.css";

import cricketbat1 from "../assets/snavbar/cricketbat1.jpg";
import crickball1 from "../assets/snavbar/crickball1.jpg";
import football1 from "../assets/snavbar/football1.jpg";
import badminton from "../assets/snavbar/badminton.jpg";
import carromboard from "../assets/snavbar/Carromboard.jpg";
import volleyball from "../assets/snavbar/Volleyballs.webp";
import shuttle from "../assets/snavbar/shuttle.webp";
import chess from "../assets/snavbar/chess.jpg";
import trophy from "../assets/snavbar/trophy.webp";
import apparels from "../assets/snavbar/apparels.webp";
import tennis from "../assets/snavbar/tennis.webp";
import basketball from "../assets/snavbar/basketball.jpg";

function SNavbar() {
  const sliderRef = useRef(null);

  const categories = [
    { img: cricketbat1, label: "Cricket Bats",  link: "/category/bat" },
    { img: crickball1,  label: "Cricket Balls", link: "/category/ball" },
    { img: football1,   label: "Footballs",     link: "/category/football" },
    { img: badminton,   label: "Badmintons",    link: "/category/badminton" },
    { img: carromboard, label: "Carromboards",  link: "/category/carromboard" },
    { img: volleyball,  label: "Volleyballs",   link: "/category/volly" },
    { img: basketball,  label: "Basketballs",   link: "/category/basketball" },
    { img: shuttle,     label: "Shuttles",      link: "/category/shuttle" },
    { img: chess,       label: "Chess",         link: "/category/chess" },
    { img: tennis,      label: "Table Tennis",  link: "/category/table" },
    { img: apparels,    label: "Apparels",      link: "/category/apparels" },
    { img: trophy,      label: "Trophy",        link: "/category/trophy" },
  ];

  const scrollBy = (direction) => {
    sliderRef.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  return (
    <section className="category-container">
      <header className="category-header">
        <span className="category-kicker">Browse the lineup</span>
        <h2 className="category-heading">Pick Your Game</h2>
        <p className="category-subtitle">
          From cricket bats to chess sets — gear for every sport, every level.
        </p>
      </header>

      <div className="category-list-wrap">
        <button
          type="button"
          className="slider-btn slider-btn--left"
          onClick={() => scrollBy(-1)}
          aria-label="Scroll categories left"
        >
          <i className="fa-solid fa-chevron-left" />
        </button>

        <div className="category-list" ref={sliderRef}>
  {categories.map((item) => (
    <Link to={item.link} key={item.label} className="category-item">
      <img
        className="category-image"
        src={item.img}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <span className="category-label">{item.label}</span>
    </Link>
  ))}
</div>

        <button
          type="button"
          className="slider-btn slider-btn--right"
          onClick={() => scrollBy(1)}
          aria-label="Scroll categories right"
        >
          <i className="fa-solid fa-chevron-right" />
        </button>
      </div>
    </section>
  );
}

export default SNavbar;