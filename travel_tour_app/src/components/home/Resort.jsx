import "../../assets/styles/Resort.css";
import resort from "../../assets/img/resort.png"; 

const Resort = () => {
  return (
    <section className="resort">
      <div className="resort-container">
        <div className="resort-content">
          <h3>Book Easily</h3>
          <h2>Get Your Favourite Resort Bookings</h2>
          <p>
            Search and book top-rated resorts effortlessly with just a few clicks.
            Our platform brings you the best deals on luxury stays and scenic destinations.
          </p>
          <ul>
            <li>✔️ Compare prices easily</li>
            <li>✔️ Instant confirmations</li>
            <li>✔️ 24/7 travel assistance</li>
          </ul>
          <button className="btn-primary">Book Now</button>
        </div>
        <div className="resort-image">
          <img src={resort} alt="Resort Booking" />
        </div>
      </div>
    </section>
  );
};

export default Resort;
