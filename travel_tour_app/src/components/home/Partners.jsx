import React from 'react'
import "../../assets/styles/Partner.css"
import Emirates from "../../assets/img/partnersimg/Emirates.png";
import trivago from "../../assets/img/partnersimg/trivago.png";
import airbnb from "../../assets/img/partnersimg/airbnb.png";
import turkishAirlines from "../../assets/img/partnersimg/turkishAirlines.png";
import swiss from "../../assets/img/partnersimg/swiss.png";


const partner = () => {
  return (
   <>
    <div className='partners'>
        <div className="partners-logo">
            <img src={Emirates} alt="Emirates"/>
            <img src={trivago} alt="trivago"/>
            <img src={airbnb} alt="airbnb"/>
            <img src={turkishAirlines} alt="turkishAirlines"/>
            <img src={swiss} alt="swiss"/>
        </div>

    </div>
   </>
  );
}

export default partner;