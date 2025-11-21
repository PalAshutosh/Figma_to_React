import React from 'react'
import "./Information.css";

import img1 from "../../assets/img/pd/img1.png";
import img2 from "../../assets/img/pd/img2.png";
import img3 from "../../assets/img/pd/img3.png";
import img4 from "../../assets/img/pd/img4.png";
import img5 from "../../assets/img/pd/img5.png";
import img6 from "../../assets/img/pd/img6.png";
import luggage from "../../assets/img/pd/luggage.png";


const Information = () => {
    return (
        <div className="info-main">
            <div className="info-left">
                <div className="info-price">
                    <h2>Switzerland</h2>
                <p><span>$1,000</span>/Per Couple</p>
                </div>
                <span className='rating'>★★★★★</span>
                <p className="info-desc">
                    Ex optio sequi et quos praesentium in nostrum labore nam rerum iusto aut magni nesciunt? Quo quidem neque iste expedita est dolor similique ut quasi maxime ut deserunt autem At praesentium voluptatem aut libero nisi. Et eligendi sint ab cumque veritatis aut provident aliquam. Aut aspernatur consequuntur eum quaerat distinctio ut inventore aliquid et quasi alias ut rerum suscipit et nihil deleniti. Ex optio sequi et quos praesentium in nostrum labore nam rerum iusto aut magni nesciunt? Quo quidem neque iste expedita est dolor similique ut quasi maxime ut deserunt autem At praesentium voluptatem aut libero nisi. Et eligendi sint ab cumque veritatis aut provident aliquam. Aut aspernatur consequuntur eum quaerat distinctio ut inventore aliquid et quasi alias ut rerum suscipit et nihil deleniti.
                </p>
                <div className="info-details">
                    <p><strong>Destination</strong> :Zurich, Switzerland</p>
                    <p><strong>Departure</strong> :Main Sqaure, New City</p>
                    <p><strong>Departure Time</strong> :Approximately 08 : 10 AM</p>
                    <p><strong>Return Time</strong> :Approximately 07 : 20 PM</p>
                    <p><strong>Dress Code</strong> :Casual, comfortable and light</p>
                    <p><strong>Not Included</strong> Gallery Ticket  Lunch</p>
                    <p><strong>Included</strong> 5 star Accomodations, Airport Transfer, Breakfast, Personal Guide </p>
                </div>
                <h3>From Our Gallery</h3>
                <p className='text'>Ex optio sequi et quos praesentium in nostrum labore nam rerum iusto aut magni nesciunt? Quo quidem neque iste expedita est dolor similique ut quasi maxime ut deserunt autem At praesentium voluptatem aut libero nisi.</p>
                <div className="info-gallery">
                    <img src={img1} alt="gallery" />
                    <img src={img2} alt="gallery" />
                    <img src={img3} alt="gallery" />
                    <img src={img4} alt="gallery" />
                    <img src={img5} alt="gallery" />
                    <img src={img6} alt="gallery" />
                </div>
            </div>
            <aside className="info-sidebar">
                <h3>Book This Tour</h3>
                <input type="text" placeholder="Name" />
                <input type="email" placeholder="Email" />
                <input type="email" placeholder=" Confirm Email" />
                <input type="tel" placeholder="Mobile" />
                <input type="date" />
                <input type="number" placeholder='Number of ticket' />
                <textarea placeholder="Message"></textarea>
                <div className="infobtn">
                    <button className="info-btn">Check Availability</button>
                    <button className="info-btn">Book Now</button>
                </div>
                <img src={luggage} className="info-luggage" alt="luggage" />
            </aside>
        </div>
    );
};

export default Information;