import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2>🚀 Exoplanet Explorer</h2>

      <div className="nav-links">
        <Link to="/" className="nav-btn">
          Home
        </Link>

        {!isLoggedIn ? (
          <>
            <Link to="/login" className="nav-btn">
              Login
            </Link>

            <Link to="/register" className="nav-btn">
              Register
            </Link>
          </>
        ) : (
          <button className="nav-btn logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;  