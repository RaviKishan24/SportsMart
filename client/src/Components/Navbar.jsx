import "./Navbar.css";
import logo from "../assets/logo/smlogo.png";
import logoWide from "../assets/logo/sportsmart-logo-dark.svg";
import logoMark from "../assets/logo/sportsmart-mark.svg";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

function Navbar() {
  const user = useSelector((store) => store.userGS.user);
  let userdata;
  const routes = {
    bat: "/bat",
    ball: "/ball",
    carromboard: "/carromboard",
    badminton: "/badminton",
    basketball: "/basket",
    vollyball: "/volly",
    tabletennis: "/table",
    chess: "/chess",
    football: "/football",
  };
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    const key = searchTerm.trim().toLowerCase();
    if (routes[key]) {
      navigate(routes[key]);
    } else {
      alert("No product found!");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const getProfilePic = (imageURL) => {
    if (!imageURL) return "";
    return imageURL.replace("/upload", "/upload/w_200,h_200,c_thumb,g_face");
  };

  if (user) {
    userdata = (
      <Link className="icons user" to={"/Account"}>
        <img
          src={getProfilePic(user.profilePic)}
          alt=""
          className="profilePic"
        />
        <p className="nav-label">{user.name}</p>
      </Link>
    );
  } else {
    userdata = (
      <Link to="/Login" className="icons loginn">
        <i className="icn fa-solid fa-user"></i>
        <p className="nav-label">Login</p>
      </Link>
    );
  }

  return (
    <>
      <div className="top-strip">
        <span className="strip-long">
          Free delivery on every order above ₹999
        </span>
        <span className="strip-short">Free delivery above ₹999</span>
      </div>
      <nav className="Nav">
        <div className="nav-inner">
          {/* LOGO */}
          <Link to="/" className="logo-link" aria-label="SportsMart home">
            <picture>
              <source media="(max-width: 480px)" srcSet={logoMark} />
              <img src={logoWide} alt="SportsMart" className="logo-img" />
            </picture>
          </Link>

          {/* SEARCH */}
          <div className="search-container">
            <input
              type="text"
              className="search-bar"
              placeholder="Search Your Product Here...."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
        <button
  type="button"
  className="search-icon"
  onClick={handleSearch}
  aria-label="Search"
>
  <i className="fas fa-search" aria-hidden="true"></i>
</button>
          </div>

          {/* ICONS */}
          <div className="Icons">
            <Link className="icons cart" to={"/cart"}>
              <i className="icn fa-solid fa-cart-shopping"></i>
              <p className="nav-label">Cart</p>
            </Link>
            {userdata}
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
