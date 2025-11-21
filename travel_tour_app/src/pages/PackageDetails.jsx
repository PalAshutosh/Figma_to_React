import React, { useState } from 'react'
import "./PackageDetails.css"
import { useParams } from 'react-router-dom';

import TourPlan from "../components/tours/TourPlan";
import Location from "../components/tours/Location";
import Gallery from "../components/tours/Gallery";


import hero1img from "../assets/img/pd/hero1img.png";
import Information from '../components/tours/Information ';
const PackageDetails = () => {

    const { id } = useParams();
    const [activeTab, setActiveTab] = useState("tourplan");

    return (
        <>
            <section
                className="pd-hero"
                style={{ backgroundImage: `url(${hero1img})` }}
            >
                <div className="overlay"></div>
                <h1>Landscapes</h1>
            </section>
            <div className="pd-container">
                <div className="pd-tabs">
                    <button
                        className={activeTab === "info" ? "active" : ""}
                        onClick={() => setActiveTab("info")}
                    >
                        Information
                    </button>

                    <button
                        className={activeTab === "tour" ? "active" : ""}
                        onClick={() => setActiveTab("tour")}
                    >
                        Tour Plan
                    </button>

                    <button
                        className={activeTab === "location" ? "active" : ""}
                        onClick={() => setActiveTab("location")}
                    >
                        Location
                    </button>

                    <button
                        className={activeTab === "gallery" ? "active" : ""}
                        onClick={() => setActiveTab("gallery")}
                    >
                        Gallery
                    </button>
                </div>
                 {activeTab === "info"  && <Information />}
                {activeTab === "tour" && <TourPlan />}
                {activeTab === "location" && <Location />}
                {activeTab === "gallery" && <Gallery />}


            </div>
        </>
    );
};

export default PackageDetails