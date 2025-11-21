import React from 'react'
import "./Location.css";
import luggage from "../../assets/img/pd/luggage.png";
import grass from "../../assets/img/pd/grass.png";

const Location = () => {
  return (
    <div className="loc-wrapper">
      <div className="loc-left">
        <h2 className="loc-title">Tour Plan</h2>

        <p className="loc-text">
          Dolor eum maiores fuga qui culpa consequatur non itaque tenetur eos
          consectetur molestiae. Non omnis qui optio corrupti est dignissimos
          quia explicabo recusandae in maxime quasi aut ducimus illum aut optio
          quibusdam.
        </p>
        <div className="loc-map">
          <iframe
            title="Google Map"
            width="100%"
            height="350px"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423286.2741838789!2d-118.69192092831392!3d34.020161291015866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c7c98e1a3b7b%3A0x8c0193f1dfbec20b!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1703422668341"
          ></iframe>
        </div>
        <div className="p-text">
          <p className="loc-text">
            Sit quasi soluta non temporibus voluptas non necessitatibus tempore sit deleniti praesentium aut velit nostrum ut itaque atque ad expedita veniam. Hic deleniti officiis est sapiente explicabo non eaque corporis aut voluptatum iusto At facere enim id voluptas reprehenderit. Ut voluptas laudantium et molestias voluptatem ex doloremque omnis est ipsum nihil.
            Quo facere eveniet 33 sint rerum est internos impedit sed dignissimos quia. Et rerum deleniti et voluptates saepe qui labore quisquam non accusantium temporibus. Quo velit numquam hic excepturi sequi sed dicta doloribus! In quos possimus quo quibusdam aliquid est culpa porro sed molestiae libero At blanditiis minima a reiciendis fugiat.
          </p>
          <p className="loc-text">
            Sit quasi soluta non temporibus voluptas non necessitatibus tempore sit deleniti praesentium aut velit nostrum ut itaque atque ad expedita veniam. Hic deleniti officiis est sapiente explicabo non eaque corporis aut voluptatum iusto At facere enim id voluptas reprehenderit. Ut voluptas laudantium et molestias voluptatem ex doloremque omnis est ipsum nihil.
            Quo facere eveniet 33 sint rerum est internos impedit sed dignissimos quia. Et rerum deleniti et voluptates saepe qui labore quisquam non accusantium temporibus. Quo velit numquam hic excepturi sequi sed dicta doloribus! In quos possimus quo quibusdam aliquid est culpa porro sed molestiae libero At blanditiis minima a reiciendis fugiat.
          </p>
        </div>
        <div>
          <img src={grass} className="loc-grass" alt="grass" />
        </div>
        
      </div>
      <aside className="loc-sidebar">
        <h3>Book This Tour</h3>
        <p>Ex optio sequi et quos praesentium in nostrum labore nam rerum iusto aut magni nesciunt? Quo quidem neque iste expedita est dolo.</p>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <input type="email" placeholder=" Confirm Email" />
        <input type="number" placeholder="Phone" />
        <input type="date" placeholder=' dd-mm-yy' />
        <input type="number" placeholder='Number of ticket' />
        <textarea placeholder="Message"></textarea>
        <div className="btn">
        <button className="loc-btn">Check Availability</button>
        <button className="loc-btn">Book Now</button>
        </div>
      </aside>
      <img src={luggage} className="loc-luggage" alt="luggage" />
    </div>
  )
}

export default Location