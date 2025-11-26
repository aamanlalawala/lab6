
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const projects = require("./src/data/projects.json");

const app = express();


app.use(cors());
app.use(express.json());


app.get("/api/projects", (req, res) => {
  res.json(projects);
});


app.get("/api/weather", async (req, res) => {
  try {
    const apiKey = process.env.WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=44.6453&lon=-63.5724&appid=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      console.error("OpenWeather error:", data);
      return res.status(400).json({ error: data.message || "Weather error" });
    }

    res.json({
      city: data.name,
      temp: data.main.temp,
      humidity: data.main.humidity
    });
  } catch (err) {
    console.error("Weather fetch failed:", err);
    res.status(500).json({ error: "Weather fetch failed" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
