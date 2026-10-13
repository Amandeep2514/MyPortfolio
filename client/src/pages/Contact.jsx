import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    contactNumber: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Captured Contact Form Data:", formData);
    navigate("/");
  };

  return (
    <section className="page-container">
      <h1>Contact Me</h1>
      <div className="contact-panel">
        <h3>Contact Details</h3>
        <p><strong>Location:</strong> Brampton, Ontario</p>
        <p><strong>Email:</strong> user@example.com</p>
      </div>

      <form onSubmit={handleSubmit} className="contact-form">
        <h3>Send a Message</h3>
        <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
        <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
        <input type="tel" name="contactNumber" placeholder="Contact Number" value={formData.contactNumber} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
        <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required />
        <button type="submit" className="btn">Send Message</button>
      </form>
    </section>
  );
}
