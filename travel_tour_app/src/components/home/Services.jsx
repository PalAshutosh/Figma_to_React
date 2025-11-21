import React from 'react'
import "../../assets/styles/Services.css";

const Services = () => {

    const services = [

        { title: "Guided Tours", desc: "sunt qui repellat saepe quo velit aperiam id aliquam placeat.", icon: "🧭",badge:false },
        { title: "Best Flight Options", desc: "sunt qui repellat saepe quo velit aperiam id aliquam placeat.", icon: "✈️",badge:true },
        { title: "Religious Tours", desc: "sunt qui repellat saepe quo velit aperiam id aliquam placeat.", icon: "🕌",badge:false },
        { title: "Medical Insurance", desc: "sunt qui repellat saepe quo velit aperiam id aliquam placeat.", icon: "🏥" ,badge:false},
    ];

    return (
        <>
            <section className='services'>
                <span className='category'>CATEGORY</span>
                <h2>We Offer Best Services</h2>
                <div className="service-cards">
                    {services.map((s, i) => (
                        <div className='service-content'>
                            <div key={i} className='service-card'>
                                <span className='icon'>{s.icon}</span>
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                            </div>
                            {s.badge && <div className='service-badge'></div>}
                            
                        </div>
                    ))}
                </div>


            </section>
        </>
    );
};

export default Services;