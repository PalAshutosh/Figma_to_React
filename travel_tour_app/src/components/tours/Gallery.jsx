import React from 'react'
import "./Gallery.css";

import g1 from "../../assets/img/pd/g1.png";
import g2 from "../../assets/img/pd/g2.png";
import g3 from "../../assets/img/pd/g3.png";
import g4 from "../../assets/img/pd/g4.png";
import g5 from "../../assets/img/pd/g5.png";
import g6 from "../../assets/img/pd/g6.png";
import gg from "../../assets/img/pd/gg.png";
import grass from "../../assets/img/pd/grass.png";
import luggage from "../../assets/img/pd/luggage.png";

const Gallery = () => {
    return (
        <div className="gal-wrapper">
            <div className="gal-left-section">
                <div className="gal-top">
                    <div className="gal-col-small">
                        <img src={g1} alt="" className="gal-small" />
                        <img src={g2} alt="" className="gal-small" />
                        <img src={g3} alt="" className="gal-small" />
                    </div>
                    <div className="gal-col-big">
                        <img src={gg} alt="" className="gal-big" />
                    </div>
                </div>
                <div className="gal-row2">
                    <img src={g4} alt="" />
                    <img src={g5} alt="" className='g5' />
                </div>
                <div className="gal-col-landscap">
                    <img src={g6} alt="" className="g6" />
                </div>
                <div className="gal-pagination">
                    <span>&lt;</span>
                    <span className="gal-page">1</span>
                    <span className="gal-page">2</span>
                    <span className="gal-page">3</span>
                    <span className="gal-page">4</span>
                    <span>&gt;</span>
                </div>
                <div>
                    <img src={grass} className="gal-grass" alt="grass" />
                </div>
            </div>
            <aside className="gal-sidebar">
                <h3>Book This Tour</h3>
                <p>Ex optio sequi et quos praesentium in nostrum labore nam rerum iusto aut magni nesciunt? Quo quidem neque iste expedita est dolo.</p>
                <input type="text" placeholder="Name" />
                <input type="email" placeholder="Email" />
                <input type="email" placeholder=" Confirm Email" />
                <input type="number" placeholder="Phone" />
                <input type="date" placeholder=' dd-mm-yy' />
                <input type="number" placeholder='Number of ticket' />
                <textarea placeholder="Message"></textarea>
                <div className="gbtn">
                    <button className="gal-btn">Check Availability</button>
                    <button className="gal-btn">Book Now</button>
                </div>
                <img src={luggage} className="gal-luggage" alt="luggage" />
            </aside>

        </div>
    );
};

export default Gallery