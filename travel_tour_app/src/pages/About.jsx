import React from 'react'
import "../assets/styles/About.css"
import aboutbg from "../assets/img/about/aboutbg.png";
import sec2 from "../assets/img/about/sec2.png";
import sec3 from "../assets/img/about/sec3.png";
import sec4 from "../assets/img/about/sec4.png";
import PopularTour from '../components/home/PopularTour';
import Testimonials from "..//components/home/Testimonials";

const About = () => {
  return (
    <>
      <search className='about-hero' style={{ backgroundImage: `url(${aboutbg})` }}>
        <div className="overlay"></div>
        <div className="hero-content">
          <p>Read</p>
          <h1>About Us</h1>
        </div>
      </search>

      {/* section 2 */}

      <section className='tour-container'>
        <div className="tour-text">
          <p className="tag">Promotion</p>
          <h2>We Provide You Best Europe Sightseeing Tours</h2>
          <p>Et labore harum non nobis ipsum eum molestias mollitia et corporis 
            praesentium a laudantium internos. Non quis eius quo eligendi corrupti et 
            fugiat nulla qui soluta recusandae in maxime quasi aut ducimus illum aut 
            optio quibusdam!
          </p>
          <button className='tour-btn'>View Package</button>
        </div>
        <div className='tour-image'>
          <div className="circle-frame">
            <img src={sec2} alt="Europe tour" />
          </div>
        </div>
      </section>

      {/* section3 */}

      <section 
        className='wanderlust-banner'
        style={{ backgroundImage: `url(${sec3})` }}
      >
        <div className="wanderlust-overlay"></div>
        <div className="wanderlust-content">
          <h2>Wanderlust</h2>
          <button className='play-btn'>▶</button>
        </div>
      </section>

      <PopularTour />
      <Testimonials />
    </>
  );
};

export default About