import React from "react";

export default function About() {
  return (
    <section className="page-container">
      <h1>About Me</h1>
      <div className="about-content">
        <div className="profile-placeholder">Headshot Image</div>
        <h2>Amandeep Singh</h2>
        <p>
          I am a dedicated Software Engineering student focused on full-stack web development, software architecture, object-oriented design, and database administration.
        </p>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-resume">
          View / Download Resume (PDF)
        </a>
      </div>
    </section>
  );
}
