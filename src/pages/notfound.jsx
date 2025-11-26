import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container text-center mt-5">
      <h1 className="fw-bold" style={{color:"#F8C94A"}}>404</h1>
      <p className="mb-4">The page you're looking for does not exist.</p>

      <Link to="/">
        <button className="btn-tech">Go Home</button>
      </Link>
    </div>
  );
}

export default NotFound;
