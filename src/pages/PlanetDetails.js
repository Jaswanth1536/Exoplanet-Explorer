import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Planet3D from "../Components/ui/Planet3D";

function PlanetDetails() {
  const { id } = useParams();   // 🔥 get ID from URL
  const [planet, setPlanet] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/planets/${id}`)   // 🔥 correct fetch
      .then((res) => {
        setPlanet(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  if (!planet) {
    return <div className="loader">Loading Planet...</div>;
  }

  return (
    <div className="details">
      <h2>{planet.name}</h2>
      <Planet3D planet={planet} />
      <p><strong>Host Star:</strong> {planet.hostStar}</p>
      <p><strong>Discovery Year:</strong> {planet.discoveryYear}</p>
      <p><strong>Discovery Method:</strong> {planet.discoveryMethod}</p>
      <p><strong>Distance:</strong> {planet.distance} light years</p>
      <p><strong>Radius:</strong> {planet.radius} Earth radii</p>
      <p><strong>Mass:</strong> {planet.mass} Earth masses</p>
      <p><strong>Habitability Score:</strong> {planet.habitabilityScore}/100</p>
    </div>
  );
}

export default PlanetDetails;