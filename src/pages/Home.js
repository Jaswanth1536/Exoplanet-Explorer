import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import planets from "../data/planets";

import HeroSection from "../Components/sections/HeroSection";
import InfoSection from "../Components/sections/InfoSection";
import FactsSection from "../Components/sections/FactsSection";
import HabitabilitySection from "../Components/sections/HabitabilitySection";

import PlanetCard from "../Components/ui/PlanetCard";
import SearchBar from "../Components/ui/SearchBar";

function Home() {
  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("");
  const [category, setCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
const planetsPerPage = 5;




let filtered = planets.filter((planet) =>
  planet.name.toLowerCase().includes(search.toLowerCase())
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



  return (
    <div className="container">

      <HeroSection />
      <InfoSection />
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
      <PlanetCard key={planet.id} planet={planet} />
    ))}
  </motion.div>
</AnimatePresence>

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
        <p>© 2026 Exoplanet Explorer | Built with React</p>
      </footer>

    </div>
  );
}

export default Home;
