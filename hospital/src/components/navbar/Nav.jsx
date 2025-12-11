import React, { useState, useEffect } from "react";
import { Menu, X, Sparkles, LogOut } from "lucide-react";
import { Link, useNavigate } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./nav.css";
import { useAuth } from "../../AuthContext";

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, isDoctor, isPatient, logout, user } = useAuth();
  const menuId = "navbarMobileContent";

  const links = [
    { title: "Home", path: "/" },
    { title: "About", path: "/about" },
    { title: "Contact", path: "/contact" },
    { title: "Doctors", path: "/doctors" },
    { title: "Services", path: "/services" },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleAccountClick = () => {
    if (isDoctor) {
      navigate('/doctor/dashboard');
    } else if (isPatient) {
      navigate('/patient/profile');
    } else {
      // Fallback
      navigate('/login');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg fixed-top py-3 z-3 ${isScrolled ? "scrolled-header" : "bg-transparent"
          }`}
        aria-label="Main navigation"
      >
        <div className="container-fluid px-4 px-sm-5 px-lg-8">
          {/* Logo */}
          <Link
            className="navbar-brand d-flex align-items-center gap-3 me-auto"
            to="/"
          >
            <div className="d-flex align-items-center gap-3">
              <div className="position-relative">
                <div
                  className="logo-icon-bg d-flex align-items-center justify-content-center transform-rotate-45"
                  style={{ transform: "rotate(45deg)" }}
                >
                  <span
                    className="text-white h5 m-0"
                    style={{ transform: "rotate(-45deg)" }}
                  >
                    +
                  </span>
                </div>
              </div>
              <div>
                <h1 className="m-0 logo-gradient-text">HealthFlow</h1>
                <p className="small text-teal m-0 d-flex align-items-center gap-1 fw-semibold">
                  <Sparkles size={12} className="text-info" />
                  Modern Healthcare
                </p>
              </div>
            </div>
          </Link>

          <button
            className="navbar-toggler border-0 p-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target={`#${menuId}`}
            aria-controls={menuId}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X size={24} className="text-secondary" />
            ) : (
              <Menu size={24} className="text-secondary" />
            )}
          </button>

          <div
            className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}
            id={menuId}
          >
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-1 d-none d-lg-flex">
              {links.map((link, index) => (
                <li className="nav-item" key={index}>
                  <Link
                    className="nav-link text-secondary fw-medium px-4 py-2"
                    to={link.path}
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-3 mt-3 mt-lg-0">

              {!isAuthenticated ? (
                <>
                  <Link
                    to="/login"
                    className="btn btn-outline-primary rounded-pill px-5 py-3"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="btn btn-gradient rounded-pill px-5 py-3 shadow"
                  >
                    Register
                  </Link>
                </>
              ) : (
                <>
                  <button
                    className="btn btn-gradient rounded-pill px-5 py-3 shadow"
                    type="button"
                    onClick={handleAccountClick}
                  >
                    My Account
                  </button>
                  <button
                    className="btn btn-outline-danger rounded-pill px-4 py-3 shadow d-flex align-items-center gap-2"
                    type="button"
                    onClick={handleLogout}
                  >
                    <LogOut size={18} />
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Links */}
            <ul className="navbar-nav d-lg-none mt-3">
              {links.map((item) => (
                <li className="nav-item" key={item.title}>
                  <Link
                    className="nav-link text-secondary fw-medium px-3 py-2 rounded-lg"
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.title}
                  </Link>
                </li>
              )
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Nav;