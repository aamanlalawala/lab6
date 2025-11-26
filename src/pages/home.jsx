import React, { useEffect, useState } from "react";
import profile from "../assets/profile.jpg";
import { Link } from "react-router-dom";

function Home() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWeather() {
      try {
        const res = await fetch("http://localhost:3000/api/weather");
        const data = await res.json();
        setWeather(data);
      } catch (e) {
        console.log("Weather error:", e);
      } finally {
        setLoading(false);
      }
    }
    loadWeather();
  }, []);

  return (
    <div className="container text-center mt-5">
      <img src={profile} alt="Aaman profile pic" className="rounded-circle mb-4" width="180"
      />

      <h1 className="mainpage-title">
        Hi, I'm <span style={{color:"#F8C94A"}}>Aaman</span>
      </h1>

      <p className="mainpage-subtitle">
        Computer Science Co-op • Developer • Problem Solver
      </p>

      <p className="mainpage-intro mx-auto">
        I am Aaman Lalawala, a Computer Science student at Dalhousie University currently in my third year. 
        I enjoy building creative solutions, exploring how technology works behind the scenes, and 
        continuously improving my programming skills. Outside of tech, I also enjoy reading and discovering 
        new ideas that inspire me to grow.
      </p>

      <Link to="/projects">
        <button className="btn-tech mt-3">View My Projects</button>
      </Link>
       <div className="card card-tech mt-5 p-4 mx-auto" style={{ maxWidth: "400px" }}>
        <h4 className="fw-bold mb-3">Weather</h4>
        {!loading && weather && (
          <div className="weather-info">
            <p className="mb-1"><strong>{weather.city}</strong></p>
            <p className="mb-1">Temperature: {weather.temp}°C</p>
            <p className="mb-1">Humidity: {weather.humidity}%</p>
          </div>
        )}

        {!loading && !weather && (
          <p>Weather data unavailable</p>
        )}
      </div>
    </div>
  );
}

export default Home;
