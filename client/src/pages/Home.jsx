import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="page-container">
      <h1>Welcome to My Portfolio</h1>
      <p className="mission-statement">
        <strong>Mission Statement:</strong> To leverage modern web technologies and software engineering principles to build intuitive, accessible, and scalable digital solutions.
      </p>
      <div className="cta-buttons">
        <Link to="/about"><button className="btn">Learn More About Me</button></Link>
        <Link to="/projects"><button className="btn btn-secondary">View My Projects</button></Link>
      </div>
    </section>
  );
}
