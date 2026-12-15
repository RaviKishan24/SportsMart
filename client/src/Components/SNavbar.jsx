  import React, { useRef, useState } from 'react'
  import { Link } from 'react-router-dom'
  import './SNavbar.css'
  import cricketbat1 from '../assets/snavbar/cricketbat1.jpg'
  import crickball1 from '../assets/snavbar/crickball1.jpg'
  import football1 from '../assets/snavbar/football1.jpg'
  import badminton from '../assets/snavbar/badminton.jpg'
  import carromboard from '../assets/snavbar/Carromboard.jpg'
  import volleyball from '../assets/snavbar/Volleyballs.webp'
  import shuttle from '../assets/snavbar/shuttle.webp'
  import chess from '../assets/snavbar/chess.jpg'
  import trophy from '../assets/snavbar/trophy.webp'
  import apparels from '../assets/snavbar/apparels.png'
  import tennis from '../assets/snavbar/tennis.png'
  import basketball from '../assets/snavbar/basketball.jpg'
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
]



    return (

      <div className="category-container">
        <h4 className='category-heading'>SHOP BY CATEGORIES  </h4>
        <div className="category-list" ref={sliderRef}>
          {categories.map((item, index) => (
            <Link to={item.link} key={index}>
              <div className="category-item">
                <img className="category-image" src={item.img} alt={item.label} />
                <p className="category-label">{item.label}</p>
              </div>
            </Link>
          ))}
        </div>

      </div>




    )
  }

  export default SNavbar;
