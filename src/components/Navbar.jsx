import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // After navigating home, scroll to the target section if state is set
  useEffect(() => {
    if (location.pathname === "/" && location.state?.scrollTo) {
      const el = document.getElementById(location.state.scrollTo);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      // Clear state so back-navigation doesn't re-scroll
      window.history.replaceState({}, "");
    }
  }, [location]);

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    if (location.pathname === "/") {
      // Already on home — just scroll
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    } else {
      // On inner page — navigate home with scroll target in state
      navigate("/", { state: { scrollTo: sectionId } });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-bg" />

      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="logo-wrapper group cursor-pointer">
          <div className="relative">
            <Sparkles
              className="logo-icon text-purple-600 group-hover:rotate-12 transition-transform"
              size={24}
            />
            <div className="absolute inset-0 bg-purple-400 blur-lg opacity-0 group-hover:opacity-30 transition-opacity" />
          </div>
          <div className="logo-text-group">
            <h1 className="logo-text">THE VIBE</h1>
            <p className="tagline">Kolkata's Best party organiser</p>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="nav-links">
          <li className="nav-link-wrapper">
            <button onClick={() => handleNavClick("home")} className="nav-link">
              Home
            </button>
            <span className="nav-link-dot" />
          </li>
          <li className="nav-link-wrapper">
            <button
              onClick={() => handleNavClick("packages")}
              className="nav-link"
            >
              Packages
            </button>
            <span className="nav-link-dot" />
          </li>
          <li className="nav-link-wrapper">
            <button
              onClick={() => handleNavClick("contact")}
              className="nav-link"
            >
              Contact
            </button>
            <span className="nav-link-dot" />
          </li>
          <li>
            <button
              onClick={() => handleNavClick("contact")}
              className="btn-primary"
            >
              Book the Vibe
            </button>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
        <ul className="mobile-nav-links">
          {[
            { label: "Home", id: "home" },
            { label: "Packages", id: "packages" },
            { label: "Contact", id: "contact" },
          ].map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item.id)}
                className="mobile-nav-link"
              >
                {item.label}
              </button>
            </li>
          ))}
          <hr className="mobile-divider opacity-20" />
          <li>
            <button
              onClick={() => handleNavClick("contact")}
              className="btn-primary btn-primary--block"
            >
              Book Now
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
