import { useState } from "react";

function HabitabilitySection() {
  const [radius, setRadius] = useState("");
  const [mass, setMass] = useState("");
  const [distance, setDistance] = useState("");
  const [score, setScore] = useState(null);

  const calculateScore = () => {
    let baseScore = 100;

    const r = parseFloat(radius);
    const m = parseFloat(mass);
    const d = parseFloat(distance);

    if (!r || !m || !d) return;

    if (r < 0.5 || r > 2) baseScore -= 30;
    if (m < 0.5 || m > 5) baseScore -= 30;
    if (d < 0.8 || d > 1.5) baseScore -= 40;

    if (baseScore < 0) baseScore = 0;

    setScore(baseScore);
  };

  return (
    <section className="section habitability">
      <h2>🌍 Habitability Score Calculator</h2>

      <div className="habitability-form">
        <input
          type="number"
          placeholder="Planet Radius (Earth = 1)"
          value={radius}
          onChange={(e) => setRadius(e.target.value)}
        />
        <input
          type="number"
          placeholder="Planet Mass (Earth = 1)"
          value={mass}
          onChange={(e) => setMass(e.target.value)}
        />
        <input
          type="number"
          placeholder="Distance from Star (AU)"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
        />
        <button onClick={calculateScore}>Calculate</button>
      </div>

      {score !== null && (
        <div className="score-result">
          <h3>Habitability Score: {score} / 100</h3>
        </div>
      )}
    </section>
  );
}

export default HabitabilitySection;
