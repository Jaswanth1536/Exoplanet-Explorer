import { FaRocket } from "react-icons/fa";

function HeroSection() {
  return (
    <section className="section hero">
      <h1 className="hero-title">
        <FaRocket className="rocket-icon" />
        Explore the Universe Beyond
      </h1>
      <p>Discover distant worlds orbiting faraway stars.</p>
    </section>
  );
}

export default HeroSection;
