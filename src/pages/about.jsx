import React, { useState } from "react";

const allSkills = [
  "Java",
  "C++",
  "Python",
  "JavaScript",
  "SQL",
  "Bash",
  "Git",
  "Firebase",
  "Supabase",
  "REST APIs",
  "Linux",
  "HTML/CSS",
  "React",
  "Node.js",
  "Power BI",
  "Tableau",
  "Microsoft Office",
  "Adobe Photoshop",
  "Adobe Premiere Pro",
  "Figma",
];

function About() {
  const [searchText, setSearchText] = useState("");

  const filteredSkills = allSkills.filter((skill) => skill.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="container mt-5 about-page">
      <h2 className="mb-3 about-heading">About Me</h2>
      <p className="about-intro">
        I'm Aaman Lalawala, a third-year Computer Science student at Dalhousie University in the co-op program. I enjoy building solutions, troubleshooting real-world issues, and learning how systems work behind
        the scenes. I like working in environments where I can solve problems, help people, and keep improving my technical skills.
      </p>

      <div className="row g-4 mt-3">
        <div className="col-md-6">
          <div className="card card-tech p-4 h-100">
            <h4 className="about-section-title">Education</h4>
            <p className="mb-2">
              <strong>Dalhousie University</strong>
              <br />
              Bachelor of Computer Science (Co-op), 2022 - 2026
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card card-tech p-4 h-100">
            <h4 className="about-section-title">Quick Overview</h4>
            <ul className="about-list">
              <li>
                3rd-year Computer Science student at Dalhousie
              </li>
              <li>
                Hands-on experience in technical support and troubleshooting
              </li>
              <li>
                Comfortable working across Windows, macOS, and Linux
              </li>
              <li>
                Enjoys reading, learning new tools, and participating in tech
                events
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="row g-4 mt-3">
        <div className="col-md-6">
          <div className="card card-tech p-4 h-100">
            <h4 className="about-section-title">Technical Skills</h4>
            <p className="mb-2">
              Here are some of the technologies I work with:
            </p>

            <input
              type="text"
              className="form-control mb-3 skill-search"
              placeholder="Search skills..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <div className="d-flex flex-wrap gap-2">
              {filteredSkills.map((skill) => (
                <span key={skill} className="tag-pill">
                  {skill}
                </span>
              ))}
              {filteredSkills.length === 0 && (
                <p className="mb-0">No matching skills.</p>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card card-tech p-4 h-100">
            <h4 className="about-section-title">Experience</h4>
            <p className="mb-2">
              I've worked as a Technical Support Assistant, helping students and staff with hardware, software, and account issues while maintaining systems and documenting fixes for future use.
            </p>
            <ul className="about-list">
              <li>Diagnosing and resolving device and software problems</li>
              <li>Automating small tasks to save time and energy</li>
              <li>
                Communicating technical info clearly to non-technical users
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;