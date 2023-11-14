import React from 'react';
import '../assets/styles/NavbarModel.css';
import mobileImage from '../assets/images/mobile2full.png';

const Navbar = () => {
  return (
    <div className="navbar">
      <img src={mobileImage} alt="StreetSeekr" className="logo" />
    </div>
  );
};

export default Navbar;
