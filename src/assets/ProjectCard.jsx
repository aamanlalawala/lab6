import React from "react";
function ProjectCard({ title, language, description }) {
  return (
    <div className="card card-tech p-3 mb-4" id="project-card">
      <h4 className="fw-bold">{title}</h4>
      <p className="text-warning">{language}</p>
      <p>{description}</p>
    </div>
  );
}

export default ProjectCard;
