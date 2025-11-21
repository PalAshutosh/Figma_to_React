import React from 'react'
import "../../assets/styles/Nextholiday.css"
import nextholiday from "../../assets/img/nextholiday.png";
const Nextholiday = () => {
  return (
    <>
      <section className="cta">
      <img src={nextholiday} alt="Holiday" className="cta-bg" />
      <div className="cta-content">
        <h2>Let’s Make Your Next Holiday Amazing</h2>
        <button className="btn-primary">Plan Your Trip</button>
      </div>
    </section>
    </>
  )
}

export default Nextholiday