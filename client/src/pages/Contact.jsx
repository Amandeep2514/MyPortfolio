import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const API_URL = "http://localhost:3000/api/contacts";

export default function Contact() {
  const { token } = useContext(AuthContext) || {};

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    contactNumber: "",
    email: "",
    message: ""
  });
  const [statusMsg, setStatusMsg] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg("");
    setError("");
    setSubmitting(true);

    try {
      const headers = { "Content-Type": "application/json" };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const res = await fetch(API_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || data.message || "Failed to send message.");
        return;
      }

      setStatusMsg("Message sent and saved to database!");
      setFormData({
        firstName: "",
        lastName: "",
        contactNumber: "",
        email: "",
        message: ""
      });
    } catch (err) {
      setError("Could not connect to server at http://localhost:3000.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-container">
      <h1>Contact Me</h1>
      <div className="contact-panel">
        <h3>Contact Details</h3>
        <p><strong>Location:</strong> Brampton, Ontario</p>
        <p><strong>Email:</strong> user@example.com</p>
      </div>

      {statusMsg && <p style={{ color: "green" }}>{statusMsg}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit} className="contact-form">
        <h3>Send a Message</h3>
        <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
        <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
        <input type="tel" name="contactNumber" placeholder="Contact Number" value={formData.contactNumber} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
        <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required />
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
}