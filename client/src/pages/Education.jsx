import React from "react";

export default function Education() {
  const qualifications = [
    {
      degree: "Advanced Diploma in Software Engineering Technology",
      institution: "Centennial College",
      dates: "2024 - Present"
    },
    {
      degree: "Secondary School Diploma",
      institution: "High School",
      dates: "2020 - 2024"
    }
  ];

  return (
    <section className="page-container">
      <h1>Education & Qualifications</h1>
      <div className="education-list">
        {qualifications.map((item, idx) => (
          <div key={idx} className="education-item">
            <h3>{item.degree}</h3>
            <p><strong>Institution:</strong> {item.institution}</p>
            <p><strong>Dates:</strong> {item.dates}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
