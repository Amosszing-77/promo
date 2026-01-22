import "./Footer.css";

// Footer Component - Add this after all sections in App.js
function Footer() {
  return (
    <footer className="cod-footer">
      <div className="cod-footer-top">
        <div className="cod-footer-grid">
          {/* Brand Column */}
          <div className="cod-footer-brand">
            <div className="cod-footer-logo">
              <span className="cod-footer-logo-text">TACTICAL</span>
              <span className="cod-footer-logo-accent">GEAR</span>
            </div>
            <p className="cod-footer-tagline">
              High-performance gaming equipment for elite operators.
              Military-grade precision meets cutting-edge technology.
            </p>
            <div className="cod-footer-social">
              <a href="#" className="cod-social-link">
                <span className="cod-social-icon">⌘</span>
                <span className="cod-social-text">DISCORD</span>
              </a>
              <a href="#" className="cod-social-link">
                <span className="cod-social-icon">📺</span>
                <span className="cod-social-text">TWITCH</span>
              </a>
              <a href="#" className="cod-social-link">
                <span className="cod-social-icon">🕹️</span>
                <span className="cod-social-text">YOUTUBE</span>
              </a>
              <a href="#" className="cod-social-link">
                <span className="cod-social-icon">🎮</span>
                <span className="cod-social-text">TWITTER</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="cod-footer-column">
            <h3 className="cod-footer-title">OPERATIONS</h3>
            <ul className="cod-footer-links">
              <li>
                <a href="#" className="cod-footer-link">
                  Gaming PCs
                </a>
              </li>
              <li>
                <a href="#" className="cod-footer-link">
                  Monitors
                </a>
              </li>
              <li>
                <a href="#" className="cod-footer-link">
                  Peripherals
                </a>
              </li>
              <li>
                <a href="#" className="cod-footer-link">
                  Consoles
                </a>
              </li>
              <li>
                <a href="#" className="cod-footer-link">
                  Collectibles
                </a>
              </li>
              <li>
                <a href="#" className="cod-footer-link">
                  Accessories
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="cod-footer-column">
            <h3 className="cod-footer-title">SUPPORT</h3>
            <ul className="cod-footer-links">
              <li>
                <a href="#" className="cod-footer-link">
                  Contact Command
                </a>
              </li>
              <li>
                <a href="#" className="cod-footer-link">
                  FAQ / Intel
                </a>
              </li>
              <li>
                <a href="#" className="cod-footer-link">
                  Shipping & Logistics
                </a>
              </li>
              <li>
                <a href="#" className="cod-footer-link">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#" className="cod-footer-link">
                  Warranty
                </a>
              </li>
              <li>
                <a href="#" className="cod-footer-link">
                  Technical Support
                </a>
              </li>
            </ul>
          </div>

          {/* Intel (Newsletter) */}
          <div className="cod-footer-column">
            <h3 className="cod-footer-title">GET INTEL</h3>
            <p className="cod-footer-intel">
              Subscribe for mission updates, exclusive drops, and tactical gear
              announcements.
            </p>
            <div className="cod-newsletter">
              <div className="cod-input-group">
                <input
                  type="email"
                  placeholder="YOUR EMAIL ADDRESS"
                  className="cod-email-input"
                />
                <button className="cod-submit-button">
                  <span className="cod-submit-text">SUBSCRIBE</span>
                  <span className="cod-submit-arrow">➤</span>
                </button>
              </div>
              <div className="cod-radio-group">
                <label className="cod-radio-label">
                  <input type="radio" name="frequency" defaultChecked />
                  <span className="cod-radio-custom"></span>
                  <span>Weekly Updates</span>
                </label>
                <label className="cod-radio-label">
                  <input type="radio" name="frequency" />
                  <span className="cod-radio-custom"></span>
                  <span>Major Drops Only</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="cod-payment-section">
        <h4 className="cod-payment-title">SECURE PAYMENT SYSTEMS</h4>
        <div className="cod-payment-methods">
          <span className="cod-payment-method">⚡ CRYPTO</span>
          <span className="cod-payment-method">💳 VISA</span>
          <span className="cod-payment-method">🏦 MASTERCARD</span>
          <span className="cod-payment-method">📱 PAYPAL</span>
          <span className="cod-payment-method">🎮 STEAM WALLET</span>
          <span className="cod-payment-method">🛡️ APPLE PAY</span>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="cod-footer-bottom">
        <div className="cod-footer-bottom-content">
          <div className="cod-copyright">
            <span className="cod-copyright-text">
              © 2024 TACTICAL GEAR. ALL RIGHTS RESERVED.
            </span>
            <span className="cod-copyright-id">OPERATION_ID: TG-2024-001</span>
          </div>

          <div className="cod-legal-links">
            <a href="#" className="cod-legal-link">
              Terms of Service
            </a>
            <span className="cod-separator">|</span>
            <a href="#" className="cod-legal-link">
              Privacy Policy
            </a>
            <span className="cod-separator">|</span>
            <a href="#" className="cod-legal-link">
              Cookie Policy
            </a>
            <span className="cod-separator">|</span>
            <a href="#" className="cod-legal-link">
              Compliance
            </a>
            <span className="cod-separator">|</span>
            <a href="#" className="cod-legal-link">
              Accessibility
            </a>
          </div>

          <div className="cod-security-badge">
            <span className="cod-security-icon">🛡️</span>
            <span className="cod-security-text">
              SECURE SITE • ENCRYPTED • MIL-SPEC SECURITY
            </span>
          </div>
        </div>

        {/* Tactical Elements */}
        <div className="cod-tactical-elements">
          <div className="cod-radar">
            <div className="cod-radar-sweep"></div>
            <span className="cod-radar-text">ONLINE</span>
          </div>
          <div className="cod-signal">
            <div className="cod-signal-bar"></div>
            <div className="cod-signal-bar"></div>
            <div className="cod-signal-bar"></div>
            <div className="cod-signal-text">SIGNAL STRENGTH: 100%</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
