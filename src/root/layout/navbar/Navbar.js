import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import brand from "../../../assets/image/logo.png";

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  }, [navigate]);

  const handleLogOut = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-sm"  style={{ backgroundColor: "rgba(54, 126, 199, 0.5)" }}>
      <div className="container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand">
          <img src={brand} alt="Logo" style={{ height: "40px" }} />
        </Link>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse " id="navbarContent">
          {/* Left Links */}
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link fw-bold " to="/events/free">Free Events</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-bold" to="/events/pro">Pro Events</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-bold" to="/events/upload">Upload</Link>
            </li>
          </ul>

          {/* Right Side */}
          <ul className="navbar-nav ms-auto">
            {user ? (
              <>
                {/* Profile Circle with first letter of name */}
              <li className="nav-item d-flex align-items-center me-2">
  <Link
    to="/users/profile"
    className="d-flex align-items-center text-decoration-none"
  >
    <div
      className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center"
      style={{ width: "40px", height: "40px", fontWeight: "bold" }}
    >
      {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
    </div>
    <span className="ms-2 text-white">{user?.name || "User"}</span>
  </Link>
</li>


                {/* 3 Dots Dropdown */}
                <li className="nav-item dropdown mt-2">
                  <button
                    className="btn btn-sm text-white dropdown-toggle"
                    id="userMenu"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ background: "transparent", border: "none" }}
                  >
                    
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end mt-3 bg-warning" aria-labelledby="userMenu">
                    <li>
                      <button className="dropdown-item btn btn-sm" onClick={handleLogOut}>
                        Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/users/login">
                    <i className="fas fa-sign-in-alt me-1"></i> Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/users/register">
                    <i className="fas fa-user-plus me-1"></i> Register
                  </Link>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
