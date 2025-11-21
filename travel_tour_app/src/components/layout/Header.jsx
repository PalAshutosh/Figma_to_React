import React, { useState } from 'react';
import "../../assets/styles/Header.css";
import { Link } from 'react-router-dom';

const Header = () => {

  const [open , setOpen] = useState(false);
   const toggleDropdown = () => {
    setOpen(!open);
  };

  const closeDropdown = () => {
    setOpen(false);
  };
  return (
    <>
      <header className='header'>
       
          <div className='header-container'>
            <div className='logo'><h2>Travel</h2></div>
            <nav>
              <Link to="/">Home</Link>
              <Link to="About">About</Link>
            <div className="dropdown">
              <button className="dropdown-btn" onClick={toggleDropdown}>
                Services <span className="arrow">▼</span>
              </button>

              {open && (
                <div className="dropdown-menu">
                  <span className="dropdown-arrow"></span>

                  <Link to="/honeymoon" onClick={closeDropdown}>Honeymoon Packages</Link>
                  <Link to="/tours" onClick={closeDropdown}>Tours Packages</Link>
                  <Link to="/events" onClick={closeDropdown}>Musical Events</Link>
                  <Link to="/build-package" onClick={closeDropdown}>Build Package</Link>
                </div>
              )}
            </div>
                <Link to="PackagesArchive">PackagesArchive</Link>
                <Link to="#">Upcomming Packages</Link>
              </nav>
              <div>
                <button className='nav-btn'>
                  <Link to="/login">Get in Tough</Link>
                </button>
              </div>
            </div>
       
      </header>
    </>
  )
}

export default Header