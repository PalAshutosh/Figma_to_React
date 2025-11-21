import React from 'react'
import "./PackagesArchive.css"
import heroimg from "../assets/img/packageA/heroimg.png";
import swiss from "../assets/img/packageA/swiss.png";
import barlin from "../assets/img/packageA/barlin.png";
import maldives from "../assets/img/packageA/maldives.png";
import torronto from "../assets/img/packageA/torronto.png";
import baku from "../assets/img/packageA/baku.png";
import chinese from "../assets/img/packageA/chinese.png";
import luggage from "../assets/img/packageA/luggage.png";
import shell from "../assets/img/packageA/shell.png";
import { Link } from "react-router-dom";


const PackagesArchive = () => {
  const packageList = [
    { id: 1, title: "Switzerland", price: 1000, rating: 5, img: swiss },
    { id: 2, title: "Berlin", price: 800, rating: 4, img: barlin },
    { id: 3, title: "Maldives", price: 1200, rating: 5, img: maldives },
    { id: 4, title: "Toronto", price: 900, rating: 4, img: torronto },
    { id: 5, title: "Baku", price: 650, rating: 4, img: baku },
    { id: 6, title: "Chinese", price: 720, rating: 5, img: chinese },
  ]
  return (
    <>
      <section className='hero-section' style={{ backgroundImage: `url(${heroimg})` }}>
        <div className="overlay"></div>
        <div className="hero-content">
          <p>Search tour</p>
          <h1>Travel With Us</h1>
        </div>
      </section>
      <div className="container">
        <div className="filters-row">
          <button className="filter-btn">
            <i className="fa-regular fa-calendar"></i>
            Date
          </button>

          <button className="filter-btn">
            <i className="fa-solid fa-arrow-down-wide-short"></i>
            Price Low To High
          </button>

          <button className="filter-btn">
            <i className="fa-solid fa-arrow-up-wide-short"></i>
            Price High To Low
          </button>

          <button className="filter-btn">
            <i className="fa-regular fa-pen-to-square"></i>
            Name (A–Z)
          </button>
        </div>

        <div className='card-container'>
          <div className="cards">
            {packageList.map((item) => (
              <Link to={`/package/${item.id}`} className='card' key={item.id}
               style={{ textDecoration: "none", color: "inherit" }}
              >
                <img src={item.img} alt={item.title} />
                <div className='card-info'>
                  <h3>{item.title}</h3>
                  <p>${item.price}</p>
                  <span className="stars">
                    {"★".repeat(item.rating)}
                    {"☆".repeat(5 - item.rating)}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <aside className="trip-sidebar">
            <h3>Plan Your Trip</h3>
            <p>Ex optio sequi et quos praesentium in nostrum labore 
              nam rerum iusto aut magni nesciunt? Quo quidem neque iste 
              expedita est dolo.
            </p>
            <input type="text" placeholder="Search Tour" />
            <input type="text" placeholder="Where To? " />
            <input type="date" />

            <h4>Filter By Price</h4>
            <input type="range" min="200" max="2000" defaultValue="1000" />
            <p>Price: $200 - $2000</p>

            <button className="btn-book">Book Now</button>

            <img src={luggage} alt="luggage" className="decor-luggage" />
          </aside>

        </div>
      </div>
    </>
  );
};

export default PackagesArchive;