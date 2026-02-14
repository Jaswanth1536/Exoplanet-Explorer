import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🚀 Exoplanet Explorer</h2>
      <Link to="/" style={{color:"#00eaff", textDecoration:"none"}}>
        Home
      </Link>
    </nav>
  );
}

export default Navbar;
