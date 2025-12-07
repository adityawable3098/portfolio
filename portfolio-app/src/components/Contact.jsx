import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you, ${formData.name}! Your message has been received successfully.`
    );

    // Reset form after submission
    setFormData({
      name: "",
      email: "",
      mobile: "",
      message: "",
    });
  };

  return (
    <section className="contact py-5" id="contact">
      <div className="heading text-center">
        <small>Get in Touch</small>
        <h3>Any Questions? Feel Free to Contact</h3>
      </div>

      <div className="row justify-content-evenly mt-5 container mx-auto">
        {/* Contact Details */}
        <div className="col-md-5 col-10 contact-details" data-aos="slide-right">
          <div className="row justify-content-evenly align-items-center mb-3">
            <div className="col-1">
              <i className="bi bi-geo-alt-fill"></i>
            </div>
            <div className="col-11">
              <p>Malegaon BK, Baramati, Pune - 413115</p>
            </div>
          </div>

          <div className="row justify-content-evenly align-items-center mb-3">
            <div className="col-1">
              <i className="bi bi-telephone-fill"></i>
            </div>
            <div className="col-11">
              <p>+91 7350642196</p>
            </div>
          </div>

          <div className="row justify-content-evenly align-items-center">
            <div className="col-1">
              <i className="bi bi-send-fill"></i>
            </div>
            <div className="col-11">
              <p>adityawable3098@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-md-5 col-10 mt-3 mt-md-0" data-aos="slide-left">
          <div className="contact-form">
            <form id="contactForm" onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="E-mail"
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Mobile No."
                />
              </div>

              <div className="mb-3">
                <textarea
                  className="form-control"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows="5"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="c-btn h-btn mt-3 py-3 px-5 rounded-pill"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
