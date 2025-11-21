import React from "react";
import "../../assets/styles/TrendingTours.css";

import Switzerland from "../../assets/img/Switzerland.png";
import amazon from "../../assets/img/amazon.png";
import giza from "../../assets/img/giza.png";

const tours = [
  {
    id: 1,
    title: "Switzerland",
    region: "Europe",
    days: 8,
    people: 25,
    price: "1,000 $",
    oldPrice: "1,200 $",
    img: Switzerland,
    badge: "Popular",
  },
  {
    id: 2,
    title: "Amazon",
    region: "Brazil",
    days: 8,
    people: 30,
    price: "1,223 $",
    oldPrice: "1,200 $",
    img: amazon,
    badge: "",
  },
  {
    id: 3,
    title: "Giza",
    region: "Egypt",
    days: 8,
    people: 15,
    price: "1,200 $",
    oldPrice: "1,300 $",
    img: giza,
    badge: "Hot",
  },
];

const TrendingTours = () => {
  return (
    <section className="trending-section">
      <div className="trending-title-wrap">
        <div className="title-box">
          <p className="tiny">TRENDY</p>
          <h2>Our Trending Tour Packages</h2>
        </div>
      </div>

      <div className="cards-wrap-container">
        {tours.map((t) => (
          <article key={t.id} className="tour-card">
            <div className="card-image">
              <img src={t.img} alt={t.title} />
              {t.badge && <span className="card-badge">{t.badge}</span>}
            </div>

            <div className="card-body">
              <div className="card-meta">
                <div className="meta-left">
                  <span className="icon">🗓️</span>
                  <small>{t.days} Days</small>
                  <span className="dot">•</span>
                  <span className="icon">👥</span>
                  <small>{t.people} People Going</small>
                </div>
                <div className="rating">★★★★★</div>
              </div>

              <h3 className="card-title">{t.title}</h3>
              <p className="card-region">{t.region}</p>

              {/* ✅ Price below region */}
              <div className="price-container">
                <span className="current">{t.price}</span>
                <span className="old">{t.oldPrice}</span>
              </div>
              <p className="card-desc">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis
                dolores molestiae numquam voluptate.
              </p>

              {/* ✅ Button stays alone at bottom */}
              <div className="card-footer">
                <button className="explore-btn">Explore Now</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TrendingTours;
