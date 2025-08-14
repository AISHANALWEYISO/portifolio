// src/pages/Contact.js
import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For demo, just alert the message
    alert(`Message sent!\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
    // Reset form
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="container py-5" style={{ backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
      <h1 className="text-center mb-5">Contact Me</h1>

      <div className="row justify-content-center">
        {/* Contact Info */}
        <div className="col-md-4 mb-4">
          <div className="card p-4" style={{ borderRadius: "15px", boxShadow: "0 5px 20px rgba(0,0,0,0.1)" }}>
            <h5>Email</h5>
            <p>
              <a href="mailto:nalweyisoa22@gmail.com" className="text-decoration-none">
                nalweyisoa22@gmail.com
              </a>
            </p>
            <h5>Phone</h5>
            <p>+256 700 000000</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-md-6">
          <div className="card p-4" style={{ borderRadius: "15px", boxShadow: "0 5px 20px rgba(0,0,0,0.1)" }}>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Your Email"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  placeholder="Your Message"
                ></textarea>
              </div>
              <button type="submit" className="btn btn-success w-100">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
