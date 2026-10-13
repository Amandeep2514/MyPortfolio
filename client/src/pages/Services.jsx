import React from "react";

export default function Services() {
  const servicesList = [
    {
      title: "Web Development",
      description: "Building responsive dynamic single-page applications using React, JavaScript, HTML5, and CSS3."
    },
    {
      title: "General Software Programming",
      description: "Developing desktop software applications using C# and Python with clean code structures."
    },
    {
      title: "Database Design & SQL Administration",
      description: "Designing normalized ER diagrams, crafting DDL/DML scripts, and optimizing multi-table SQL queries."
    }
  ];

  return (
    <section className="page-container">
      <h1>Services Offered</h1>
      <div className="card-grid">
        {servicesList.map((service, idx) => (
          <div key={idx} className="card">
            <div className="img-placeholder">Service Icon {idx + 1}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
