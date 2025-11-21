import "../../assets/styles/EuropeTour.css";
import eiffel from "../../assets/img/eiffel.png"; // main tall image
import tour1 from "../../assets/img/tour1.png";
import tour2 from "../../assets/img/tour2.png";
import tour3 from "../../assets/img/tour3.png";
import tour4 from "../../assets/img/tour4.png";
import nature from "../../assets/img/nature.jpg";
import city from "../../assets/img/city.png";

const EuropeTours = () => {
  const miniTours = [
    { id: 1, img: tour1, price: "$700" },
    { id: 2, img: tour2, price: "$800" },
    { id: 3, img: tour3, price: "$500" },
    { id: 4, img: tour4, price: "$400" },
  ];

  return (
    <>
      {/* --- Europe Sightseeing Section --- */}
      <section className="europe-section">
        <div className="europe-container">
          <div className="europe-left">
            <p className="tag">PROMOTION</p>
            <h2>We Provide You Best <br /> Europe Sightseeing Tours</h2>
            <p className="desc">
              Explore the most iconic landmarks and breathtaking cities across Europe.
              From romantic Paris to historic Rome, our curated tours ensure an
              unforgettable experience at the best prices.
            </p>
            <button className="btn-primary">View Packages</button>


            <div className="mini-tours">
              {miniTours.map((tour) => (
                <div key={tour.id} className="mini-card">
                  <img src={tour.img} alt="destination" />
                  <span className="price">{tour.price}</span>
                </div>
              ))}
            </div>
          </div>
          <aside>
            <div className="europe-right">
              <div className="main-image">
                <img src={eiffel} alt="Eiffel Tower" />
                <p className="side-text">Breath Taking Viewes</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* --- Explore Nature & Cities Section --- */}
      <section className="explore-section">
        <div className="explore-card" style={{ backgroundImage: `url(${nature})` }}>
          <p className="tag">PROMOTION</p>
          <h3>Explore Nature</h3>
          <button className="btn-secondary">View Packages</button>
        </div>

        <div className="explore-card" style={{ backgroundImage: `url(${city})` }}>
          <p className="tag">PROMOTION</p>
          <h3>Explore Cities</h3>
          <button className="btn-secondary">View Packages</button>
        </div>
      </section>
    </>
  );
};

export default EuropeTours;
