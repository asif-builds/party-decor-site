import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      {/* Background layer for smooth scroll effect */}
      <div className="navbar-bg" />

      <div className="nav-container">
        {/* Logo Section */}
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
            <a href="#home" className="nav-link">
              Home
            </a>
            <span className="nav-link-dot" />
          </li>

          <li className="nav-link-wrapper">
            <a href="#packages" className="nav-link">
              Packages
            </a>
            <span className="nav-link-dot" />
          </li>

          <li className="nav-link-wrapper">
            <a href="#contact" className="nav-link">
              Contact
            </a>
            <span className="nav-link-dot" />
          </li>

          <li>
            <a href="#contact" className="btn-primary">
              Book the Vibe
            </a>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu (Matches the new theme) */}
      <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
        <ul className="mobile-nav-links">
          {["Packages", "Gallery", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="mobile-nav-link"
              >
                {item}
              </a>
            </li>
          ))}
          <hr className="mobile-divider opacity-20" />
          <li>
            <a href="#" className="btn-primary btn-primary--block">
              Book Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
