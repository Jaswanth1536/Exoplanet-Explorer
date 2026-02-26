import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

import HeroSection from "../Components/sections/HeroSection";
import InfoSection from "../Components/sections/InfoSection";
import FactsSection from "../Components/sections/FactsSection";
import HabitabilitySection from "../Components/sections/HabitabilitySection";

import PlanetCard from "../Components/ui/PlanetCard";
import SearchBar from "../Components/ui/SearchBar";

function Home() {
  const [planets, setPlanets] = useState([]);
  const [nasaData, setNasaData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [category, setCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const planetsPerPage = 5;

  // 🔥 Fetch planets from backend
  useEffect(() => {
    axios.get("http://localhost:5000/api/planets")
      .then(res => {
        setPlanets(res.data);
        setLoading(false);
      })
      .catch(err => console.log(err));
  }, []);

  // 🔥 Fetch NASA APOD
  useEffect(() => {
    axios.get("http://localhost:5000/api/planets/nasa-apod")
      .then(res => setNasaData(res.data))
      .catch(err => console.log(err));
  }, []);

  // 🔥 Filtering
  let filtered = planets.filter((planet) =>
    planet.name?.toLowerCase().includes(search.toLowerCase())
  );

  if (sortBy === "year") {
    filtered.sort((a, b) => b.discoveryYear - a.discoveryYear);
  }

  if (sortBy === "score") {
    filtered.sort((a, b) => b.habitabilityScore - a.habitabilityScore);
  }

  if (category === "habitable") {
    filtered = filtered.filter(p => p.habitabilityScore > 80);
  }

  if (category === "gas") {
    filtered = filtered.filter(p => p.radius > 8);
  }

  const indexOfLastPlanet = currentPage * planetsPerPage;
  const indexOfFirstPlanet = indexOfLastPlanet - planetsPerPage;

  const displayedPlanets = filtered.slice(
    indexOfFirstPlanet,
    indexOfLastPlanet
  );

  if (loading) {
    return <div className="loader">Loading Planets...</div>;
  }

  return (
    <div className="container">

      <HeroSection />

     

      <InfoSection />

       {/* 🌌 NASA SECTION */}
      {nasaData && (
        <section className="nasa-section">
          <h2>🌌 NASA Astronomy Picture of the Day</h2>
          <h3>{nasaData.title}</h3>
          <p><strong>Date:</strong> {nasaData.date}</p>

          <img
            src={nasaData.url}
            alt="NASA APOD"
            style={{ width: "100%", maxWidth: "700px", borderRadius: "15px" }}
          />

          <p style={{ marginTop: "20px" }}>
            {nasaData.explanation}
          </p>
        </section>
      )}
      <FactsSection />

      <section className="section explorer">

        <h2>🪐 Explore Planets</h2>

        <div className="explorer-controls">

          <div className="tabs">
            <button onClick={() => setCategory("all")}>All</button>
            <button onClick={() => setCategory("habitable")}>Habitable</button>
            <button onClick={() => setCategory("gas")}>Gas Giants</button>
          </div>

          <SearchBar search={search} setSearch={setSearch} />

          <select
            className="sort-dropdown"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="year">Discovery Year</option>
            <option value="score">Habitability Score</option>
          </select>

        </div>

        {/* 🔥 Animated Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            className="grid"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
          >
            {displayedPlanets.map((planet) => (
              <PlanetCard key={planet._id} planet={planet} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* 🔥 Pagination */}
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>

          <span>Page {currentPage}</span>

          <button
            disabled={indexOfLastPlanet >= filtered.length}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </div>

      </section>

      <HabitabilitySection />

      <footer className="footer">
        <p>© 2026 Exoplanet Explorer | Built with MERN</p>
      </footer>

    </div>
  );
}

export default Home;