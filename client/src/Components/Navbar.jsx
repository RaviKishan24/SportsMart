import './Navbar.css'
import logo from '../assets/logo/smlogo.png'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useState } from 'react'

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
    football: "/football"
  };
  const [searchTerm, setSearchTerm] = useState('');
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
    if (e.key === 'Enter') handleSearch();
  };

  const getProfilePic = (imageURL) => {
    if (!imageURL) return "";
    return imageURL.replace("/upload", "/upload/w_200,h_200,c_thumb,g_face");
  };

  if (user) {
    userdata = (
      <Link className="icons user" to={'/Account'}>
        <img src={getProfilePic(user.profilePic)} alt="" className='profilePic' />
        <p className='nav-label'>{user.name}</p>
      </Link>
    );
  } else {
    userdata = (
      <Link to="/Login" className='icons loginn'>
        <i className="icn fa-solid fa-user"></i>
        <p className='nav-label'>Login</p>
      </Link>
    );
  }

  return (
    <nav className="Nav">
      <div className="nav-inner">

        {/* LOGO */}
        <Link to="/" className='logo-link'>
          <img src={logo} alt="logo" className='smlogo' />
          <h4 className='logoName'>SPORTSMART</h4>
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
          <i className="fas fa-search search-icon" onClick={handleSearch} />
        </div>

        {/* ICONS */}
        <div className="Icons">
          <Link className='icons cart' to={"/cart"}>
            <i className="icn fa-solid fa-cart-shopping"></i>
            <p className='nav-label'>Cart</p>
          </Link>
          {userdata}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;