import React, { useState } from "react";
import "../../assets/styles/Testimonials.css";
import avatar1 from "../../assets/img/aboutus.png";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Christine Beckam",
    role: "Designer",
    avatar: avatar1,
    quote:
      "Vel officiis dolor ea illo aut eligendi ullam non laudantium magnam et recusandae molestiae sit iure unde est voluptatem quaerat. Id sunt provident quae possimus impedit vel doloremque obcaecati qui illum consectetur at ipsum omnis.",
  },
];

const Testimonials = () => {
  const [index] = useState(0);

  return (
    <section className="testimonials-section">
      <div className="testimonials-inner container">
        <p className="tag">PROMOTION</p>
        <h2 className="testimonials-title">See What Our Clients Say About Us</h2>

        <div className="testimonial-wrap">
          <article className="testimonial-card">
            <div className="avatar-wrap">
              <img src={TESTIMONIALS[index].avatar} alt="Client" />
            </div>
            <blockquote className="quote">
              “{TESTIMONIALS[index].quote}”
            </blockquote>
            <p className="author">
              <strong>{TESTIMONIALS[index].name}</strong> —{" "}
              <span>{TESTIMONIALS[index].role}</span>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
