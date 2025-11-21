import React from 'react'
import "../../assets/styles/Destination.css";
import resortcouple from "../../assets/img/resortcouple.png"

const Destination = () => {
  return (
    <>
        <section className="destination">
            <div className="destination-container">
              <div className="destination-image">
                <img src={resortcouple} alt="Romantic Destination" />
              </div>
              <div className="destination-content">
                <h3>Honeymoon Specials</h3>
                <h2>Our Romantic Tropical Destinations</h2>
                <p>
                  Enjoy the most beautiful tropical destinations for your honeymoon.
                  We provide curated packages with breathtaking views, luxury stays,
                  and memorable experiences for couples.
                </p>
                <button className="btn-primary">View Packages</button>
              </div>
            </div>
        </section>
    </>
  );
};

export default Destination;