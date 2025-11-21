import React from 'react'
import "./TourPlan.css"
import luggage from "../../assets/img/pd/luggage.png";


const tourPlan = [
    {
        day: 1,
        title: "Departure",
        desc: "Qui tempore voluptate qui quia commodi rem praesentium alias et voluptates officia sed molestiae sint et voluptas quos. Qui harum repudiandae galisum dolorem.",
        bullets: ["5 Star Accommodation", "Breakfast", "5 Star Accommodation", "Breakfast"],
    },
    {
        day: 2,
        title: "Visiting Zurich, Geneva and Zermattt",
        desc:
            "Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet.",
        bullets: ["5 Star Accommodation", "Breakfast", "5 Star Accommodation", "Breakfast"],
    },
    {
        day: 3,
        title: "Rest",
        desc:
            "Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet.",
        bullets: ["5 Star Accommodation", "Breakfast"],
    },
    {
        day: 4,
        title: "Historical Tour",
        desc: "Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet.",
        bullets: ["5 Star Accommodation", "Breakfast", "5 Star Accommodation", "Breakfast"],
    },
    {
        day: 5,
        title: "Return",
        desc:
            "Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium.",
        bullets: ["Airport drop", "Goodbye breakfast"],
    },
];
const TourPlan = () => {
    return (

        <div className="tourplan-wrapper">
            <h2 className="tourplan-title">Tour Plan</h2>
            <div className='sub-container'>
                <div className="tourplan-container">
                    {tourPlan.map((item, index) => (
                        <div className="tourplan-item" key={index}>
                            <div className="tourplan-day-box">
                                <span>{item.day}</span>
                            </div>
                            <div className="tourplan-content">
                                <h3>
                                    Day {item.day} – {item.title}
                                </h3>
                                <p className="tourplan-desc">{item.desc}</p>
                                <ul className="tourplan-list">
                                    {item.bullets.map((b, i) => (
                                        <li key={i}>{b}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
                <aside className="tp-sidebar">
                    <h3>Book This Tour</h3>
                    <p>Ex optio sequi et quos praesentium in nostrum labore nam rerum iusto aut magni nesciunt? Quo quidem neque iste expedita est dolo.</p>
                    <input type="text" placeholder="Name" />
                    <input type="email" placeholder="Email" />
                    <input type="email" placeholder=" Confirm Email" />
                    <input type="number" placeholder="Phone" />
                    <input type="date" placeholder=' dd-mm-yy'/>
                    <input type="number" placeholder='Number of ticket' />
                    <textarea placeholder="Message"></textarea>
                    <div className='tpbtn'>
                        <button type='submit' className="tp-btn">Check Availability</button>
                        <button type='submit' className="tp-btn">Book Now</button>  
                    </div>
                     <img src={luggage} className="tp-luggage" alt="luggage" />
                </aside>
               
            </div>
        </div>
    );
};

export default TourPlan