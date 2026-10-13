import React from "react";

export default function Projects() {
  const projectList = [
    {
      title: "Interactive Web Application",
      role: "Lead Front-End Developer",
      outcome: "Built an interactive JavaScript dynamic interface with local storage persistence and automated Cypress testing."
    },
    {
      title: "Server & Network Management System",
      role: "System Administrator",
      outcome: "Configured Apache virtual hosting, directory-level access control, and Samba network file sharing on Linux systems."
    },
    {
      title: "Enterprise Database Schema",
      role: "Database Designer",
      outcome: "Designed relational entity-relationship diagrams (ERDs) and executed normalized DDL/DML scripts in Oracle SQL."
    }
  ];

  return (
    <section className="page-container">
      <h1>Featured Projects</h1>
      <div className="card-grid">
        {projectList.map((proj, idx) => (
          <div key={idx} className="card">
            <div className="img-placeholder">Project Image {idx + 1}</div>
            <h3>{proj.title}</h3>
            <p><strong>Role:</strong> {proj.role}</p>
            <p><strong>Outcome:</strong> {proj.outcome}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
