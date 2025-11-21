import React from "react";
import "../../assets/styles/Hero.css";
import heroImg from "../../assets/img/hero.png";

const Hero = () => {
  return (
    <section className="hero">
      <img src={heroImg} alt="Travel Destination" className="hero-bg" />
      <div className="hero-container">
        <div className="hero-content">
          <h1>No matter where <br/> you're going to, we'll <br/>take you there</h1>
        </div>

        <div className="search-box">
          <input type="text" placeholder="Where to?" />
          <select>
            <option>Travel Type</option>
            <option>Adventure</option>
            <option>Relax</option>
            <option>Family</option>
          </select>
          <select>
            <option>Duration</option>
            <option>1 Week</option>
            <option>2 Weeks</option>
          </select>
          <button>Submit</button>
        </div>
        <div className="hero-clients">
          <div className="avatars">
            <img src="https://i.pravatar.cc/40?img=2" alt="user" />
            <img src="https://i.pravatar.cc/40?img=3" alt="user" />
            <img src="https://i.pravatar.cc/40?img=53" alt="user" />
            <img src="https://i.pravatar.cc/40?img=68" alt="user" />
            <img src="https://i.pravatar.cc/40?img=65" alt="user" />
          </div>
          <p>
            <strong>2,500</strong> people booked Tomorrowland Event in last 24 hours
          </p>
        </div>
      </div>

    </section>
  );
};

export default Hero;
