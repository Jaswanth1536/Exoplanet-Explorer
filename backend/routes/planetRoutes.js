const express = require("express");
const router = express.Router();
const Planet = require("../models/Planet");
const axios = require("axios");

// ✅ GET all planets
router.get("/", async (req, res) => {
  try {
    const planets = await Planet.find();
    res.json(planets);
  } catch (error) {
    res.status(500).json({ message: "Error fetching planets" });
  }
});


// ✅ NASA APOD route
router.get("/nasa-apod", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.nasa.gov/planetary/apod?api_key=${process.env.NASA_API_KEY}`
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "NASA API Error" });
  }
});

router.get("/fetch-nasa-exoplanets", async (req, res) => {
  try {
    const response = await axios.get(
      "https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+pl_name,hostname,disc_year,pl_rade,pl_bmasse,pl_orbper+from+ps&format=json"
    );

    const nasaPlanets = response.data.slice(0, 100);

    const formattedPlanets = nasaPlanets.map(p => ({
      name: p.pl_name,
      hostStar: p.hostname,
      discoveryYear: p.disc_year,
      radius: p.pl_rade || 1,
      mass: p.pl_bmasse || 1,
      habitabilityScore: Math.floor(Math.random() * 100)
    }));

    await Planet.insertMany(formattedPlanets);

    res.json({ message: "NASA planets imported successfully!" });

  } catch (error) {
    res.status(500).json({ message: "NASA import failed" });
  }
});

// 🧹 Delete all planets
router.delete("/clear-all", async (req, res) => {
  try {
    await Planet.deleteMany({});
    res.json({ message: "All planets deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete planets" });
  }
});

// GET single planet by ID
router.get("/:id", async (req, res) => {
  try {
    const planet = await Planet.findById(req.params.id);
    res.json(planet);
  } catch (error) {
    res.status(500).json({ message: "Planet not found" });
  }
});

module.exports = router;