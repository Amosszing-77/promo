import React from "react";
import "./App.css"; // We'll create this CSS file
import Desktop from "./Desktop";
import PlayStation from "./PlayStation";
import Footer from "./Footer";

function App() {
  return (
    <div className="cod-container">
      {/* Hero Section */}
      <div className="cod-hero">
        {/* Background with Call of Duty image and overlay */}
        <div className="cod-hero-background">
          <div className="cod-overlay"></div>
          {/* You can replace this with an actual Call of Duty image */}
          <div className="cod-bg-pattern"></div>
        </div>

        {/* Navigation */}
        <nav className="cod-nav">
          <div className="cod-logo">
            <span className="cod-text">GAMING</span>
            <span className="cod-text-accent">ARMORY</span>
          </div>
          <ul className="cod-nav-links">
            <li>
              <a href="#products" className="cod-nav-link">
                PRODUCTS
              </a>
            </li>
            <li>
              <a href="#gear" className="cod-nav-link">
                GEAR
              </a>
            </li>
            <li>
              <a href="#collectibles" className="cod-nav-link">
                COLLECTIBLES
              </a>
            </li>
            <li>
              <a href="#about" className="cod-nav-link">
                ABOUT
              </a>
            </li>
          </ul>
          <button className="cod-cta-button">PRE-ORDER NOW</button>
        </nav>

        {/* Hero Content */}
        <div className="cod-hero-content">
          <div className="cod-tagline">
            <span className="cod-tag">NEW RELEASE</span>
            <div className="cod-tag-line"></div>
          </div>

          <h1 className="cod-title">
            <span className="cod-title-main">TACTICAL</span>
            <span className="cod-title-accent">GAMING GEAR</span>
            <span className="cod-title-sub">FOR ELITE OPERATORS</span>
          </h1>

          <p className="cod-description">
            High-performance gaming equipment inspired by military-grade
            technology. Engineered for precision, durability, and ultimate
            battlefield dominance.
          </p>

          <div className="cod-hero-buttons">
            <button className="cod-primary-button">
              <span className="cod-button-text">EXPLORE COLLECTION</span>
              <div className="cod-button-bar"></div>
            </button>
            <button className="cod-secondary-button">
              <span className="cod-button-text">WATCH TRAILER</span>
              <span className="cod-play-icon">▶</span>
            </button>
          </div>

          {/* Stats Bar */}
          <div className="cod-stats">
            <div className="cod-stat">
              <span className="cod-stat-number">24H</span>
              <span className="cod-stat-label">RESPONSE TIME</span>
            </div>
            <div className="cod-stat-divider"></div>
            <div className="cod-stat">
              <span className="cod-stat-number">100K+</span>
              <span className="cod-stat-label">OPERATORS SERVED</span>
            </div>
            <div className="cod-stat-divider"></div>
            <div className="cod-stat">
              <span className="cod-stat-number">MIL-SPEC</span>
              <span className="cod-stat-label">QUALITY RATING</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="cod-scroll-indicator">
          <div className="cod-scroll-line"></div>
          <span className="cod-scroll-text">SCROLL FOR INTEL</span>
        </div>
      </div>

      <PlayStation />

      <Desktop />

      <Footer />
    </div>
  );
}

export default App;
