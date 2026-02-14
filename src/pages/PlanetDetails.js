import { useParams } from "react-router-dom";
import planets from "../data/planets";

function PlanetDetails() {
  const { id } = useParams();
  const planet = planets.find(p => p.id === parseInt(id));

  if (!planet) return <h2>Planet not found</h2>;

  return (
    <div className="details">
      <h2>{planet.name}</h2>
      <p>⭐ Host Star: {planet.hostStar}</p>
      <p>📅 Discovery Year: {planet.discoveryYear}</p>
      <p>🔭 Method: {planet.discoveryMethod}</p>
      <p>🌍 Distance: {planet.distance} light years</p>
      <p>🪐 Radius: {planet.radius} Earth radii</p>
      <p>⚖️ Mass: {planet.mass} Earth masses</p>
      <p>🌍 Habitability Score: {planet.habitabilityScore}/100</p>

    </div>
  );
}

export default PlanetDetails;
