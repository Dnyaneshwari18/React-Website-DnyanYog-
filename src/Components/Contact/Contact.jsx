import React from 'react';
import './Contact.css';
import msg_icon from '../../assets/msg-icon.png';
import mail_icon from '../../assets/mail-icon.png';
import phone_icon from '../../assets/phone-icon.png';
import location_icon from '../../assets/location-icon.png';
import white_arrow from '../../assets/white-arrow.png';

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

  
    formData.append("access_key", "256475e8-f8ed-4d0c-9822-5e758bfc54b0");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };


  return (
    <div className="contact" id="Contact">
      
      <div className="contact-col">
        <h3>
          Send us a message <img src={msg_icon} alt="" />
        </h3>
        <ul>
          <li><img src={location_icon} alt="" /> Wagholi, Pune</li>
          <li><img src={phone_icon} alt="" /> +91 7020616260</li>
          <li><img src={mail_icon} alt="" /> info.dnyanyog@gmail.com</li>
        </ul>
      </div>

      <div className="contact-col">

        <form
          action="https://api.web3forms.com/submit"
          method="POST"
        >

          {/* 🔑 Web3Forms Access Key */}
          <input
            type="hidden"
            name="access_key"
            value="256475e8-f8ed-4d0c-9822-5e758bfc54b0"
          />

          <label>Your name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your mobile number"
            required
          />

          <label>Your Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />

          <label>Write your message here</label>
          <textarea
            name="message"
            rows="6"
            placeholder="Enter your message"
            required
          ></textarea>

          <button type="submit" className="btn dark-btn">
            Submit Now <img src={white_arrow} alt="" />
          </button>

        </form>

      </div>
    </div>
  );
};

export default Contact;


