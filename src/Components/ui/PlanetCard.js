import { useNavigate } from "react-router-dom";

function PlanetCard({ planet }) {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/planet/${planet.id}`)}>
      <h3>🪐 {planet.name}</h3>
      <p>⭐ Host Star: {planet.hostStar}</p>
      <p>📅 Discovery: {planet.discoveryYear}</p>
      <p>🔭 Method: {planet.discoveryMethod}</p>
      <p>🌍 Habitability: {planet.habitabilityScore}/100</p>

    </div>
  );
}

export default PlanetCard;
