import React from 'react';
import "../../assets/styles/PopularTour.css";
import barcelona from "../../assets/img/about/barcelona.png";
import switzerland from "../../assets/img/about/switzerland.png";
import rio from "../../assets/img/about/rio.png";
import barcelona2 from "../../assets/img/about/barcelona2.png";
import mountain from "../../assets/img/about/mountain.png";
import losangeles from "../../assets/img/about/losangeles.png";
import sec2 from "../../assets/img/about/sec2.png";
import barcel from "../../assets/img/about/barcel.png";
import maldives from "../../assets/img/about/maldives.png";
import pakistan from "../../assets/img/about/pakistan.png";


const tourStatus = [
  { label: "Vacations", percent: 78 },
  { label: "Mountains", percent: 55 },
  { label: "Musical Events", percent: 30 },
];

const packages = [
  { id: 1, title: "Barcelona", price: "$840", img: barcelona },
  { id: 2, title: "Switzerland", price: "$840", img: switzerland },
  { id: 3, title: "Rio de Janeiro", price: "$840", img: rio },
  { id: 4, title: "Barcelona", price: "$840", img: barcelona2 },
  { id: 5, title: "Tommorow land", price: "$840", img: mountain },
  { id: 6, title: "Los Angeles", price: "$840", img: losangeles },
  { id: 7, title: "India", price: "$840", img: sec2 },
  { id: 8, title: "Barcelona", price: "$840", img: barcel },
  { id: 9, title: "Maldives", price: "$860", img: maldives },
  { id: 10, title: "Pakistan", price: "$840", img: pakistan },
];
const PopularTour = () => {
  return (
    <>
      <section className="popular-tours">
        <div className="container">
          <div className="popular-text">
            <p className="tag">TRENDY</p>
            <h2>Our Popular Tour Plans</h2>
            <p>
              Discover our most loved tours based on customer feedback. From
              relaxing vacations to thrilling mountain hikes and vibrant music
              festivals.
            </p>
          </div>

          <div className="stats">
            {tourStatus.map((stat, index) => (
              <div key={index} className="stat">
                <div className="circle">
                  <span>{stat.percent}%</span>
                </div>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="packages">
        <div className="container">
          <p className="tag">Explore More</p>
          <h2>Our International Packages</h2>

          <div className="packages-grid">
            {packages.map((pkg) => (
              <div key={pkg.id} className="package-card">
                <img src={pkg.img} alt={pkg.title} />
                <div className="package-overlay">
                  <h4>{pkg.title}</h4>
                  <p>{pkg.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PopularTour;