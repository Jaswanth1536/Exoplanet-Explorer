import { useNavigate } from "react-router-dom";

function PlanetCard({ planet }) {
  const navigate = useNavigate();

  const handleClick = () => {
    console.log("Planet ID:", planet._id); // 🔥 Debug
    navigate(`/planet/${planet._id}`);
  };

  return (
    <div className="card" onClick={handleClick}>
      <h3>{planet.name}</h3>
      <p>Host Star: {planet.hostStar}</p>
      <p>Habitability: {planet.habitabilityScore}/100</p>
    </div>
  );
}

export default PlanetCard;