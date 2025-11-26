import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer text-white">
      <p>© 2025 Aaman Lalawala</p>

      <div className="d-flex justify-content-center gap-4 mt-2">
        <a href="https://github.com/aamanlalawala" className="text-white" target="_blank">
          <FaGithub size={25} />
        </a>
        <a href="https://linkedin.com/in/aaman-lalawala" className="text-white" target="_blank">
          <FaLinkedin size={25} />
        </a>
        <a href="mailto:aaman.lalawala@dal.ca" className="text-white">
          <FaEnvelope size={25} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
