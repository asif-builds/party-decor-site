import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";

import { categories } from "../data/data";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-inner-wrapper">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <div className="footer-logo-box">
              <span className="logo-text">THE VIBE</span>
              <p className="tagline">Kolkata's Best Party Planner</p>
            </div>
            <p className="footer-brand-desc">
              Transforming ordinary spaces into extraordinary celebrations
              across West Bengal. Your vibe, our vision.
            </p>
            <div className="social-links-row">
              <a href="#" className="social-icon-btn">
                <FaInstagram />
              </a>
              <a href="#" className="social-icon-btn">
                <FaFacebookF />
              </a>
              <a href="#" className="social-icon-btn">
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-link-list">
              <li>
                <a href="#home" className="footer-link">
                  Home
                </a>
              </li>
              <li>
                <a href="#packages" className="footer-link">
                  Our Packages
                </a>
              </li>
              <li>
                <a href="#testimonials" className="footer-link">
                  Client Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-link-list">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/${cat.slug}`} className="footer-link">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="footer-heading">Get in Touch</h4>
            <ul className="footer-link-list">
              <li className="contact-item">
                <FaWhatsapp className="contact-icon" /> +91 00000 00000
              </li>
              <li className="contact-item">
                <FaEnvelope className="contact-icon" /> hello@partypop.in
              </li>
              <li className="contact-location">
                Serving Kolkata, Howrah, and <br />
                Surrounding Areas, West Bengal
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            © 2026 Partypop. All rights reserved.
          </p>
          <div className="footer-legal-links">
            <a href="#" className="legal-link">
              Privacy Policy
            </a>
            <a href="#" className="legal-link">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
