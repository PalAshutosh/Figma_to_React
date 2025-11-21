import React from 'react'
import "../../assets/styles/Footer.css"
import mountain from "../../assets/img/mountain.png";

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="container-footer">
          <div
            className="footer-bg"
            style={{ backgroundImage: `url(${mountain})` }}
          ></div>

          <div className="footer-container">
            <div className="footer-col">
              <h2 className="logo">Travel<span className="arrow">→</span></h2>
              <p className="desc">
                Travel helps companies <br /> manage payments easily.
              </p>
              <div className="socials">
                <a href="#"><i className="fa-brands fa-linkedin"></i></a>
                <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                <a href="#"><i className="fa-brands fa-twitter"></i></a>
                <a href="#"><i className="fa-solid fa-infinity"></i></a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Pricing</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Destinations</h4>
              <ul>
                <li><a href="#">Maldives</a></li>
                <li><a href="#">Los Angeles</a></li>
                <li><a href="#">Las Vegas</a></li>
                <li><a href="#">Toronto</a></li>
              </ul>
            </div>

            <div className="footer-col newsletter">
              <h4>Join Our Newsletter</h4>
              <div className="newsletter-box">
                <input type="email" placeholder="Your email address" />
                <button>Subscribe</button>
              </div>
              <p className="note">
                * We’ll send you weekly updates for your better <br /> tour packages.
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>Copyright © Xpro 2022. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer