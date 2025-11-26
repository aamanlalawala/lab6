import React, { useEffect, useState } from "react";
import ProjectCard from "../assets/ProjectCard";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProjects() {
      try {
        const res = await fetch("http://localhost:3000/api/projects");
        if (!res.ok) {
          throw new Error("Failed to load projects");
        }
        const data = await res.json();
        setProjects(data);
      } catch (err) {
        setError(err.message || "Error loading projects");
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  return (
    <div className="container mt-5 projects-page">
      <h2 className="mb-3 project-heading">Projects</h2>

      {!loading && error && (
        <p>Could not load projects: {error}</p>
      )}

      {!loading && !error && (
        <>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.projectName}
              language={`${project.author} • ${project.languages.join(", ")}`}
              description={project.description}
            />
          ))}
        </>
      )}
    </div>
  );
}

export default Projects;
