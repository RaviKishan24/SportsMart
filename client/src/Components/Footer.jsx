import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import appstore from "../assets/cnn/appstore.webp";
import googleplay from "../assets/cnn/googleplay.webp";
import logoDark from "../assets/logo/sportsmart-logo-dark.svg";

const TRUST_ITEMS = [
  { icon: "fa-solid fa-truck-fast", label: "Free delivery over ₹999" },
  { icon: "fa-solid fa-rotate-left", label: "7-day easy returns" },
  { icon: "fa-solid fa-shield-halved", label: "100% secure payments" },
  { icon: "fa-solid fa-award", label: "Genuine products" },
];

const BRANDS = [
  { label: "Puma", to: "/pumas" },
  { label: "Adidas", to: "/addidas" },
  { label: "Nike", to: "/nike" },
];

const SPORTS = [
  { label: "Cricket", to: "/criket" },
  { label: "Football", to: "/foot" },
  { label: "Archery", to: "/archery" },
  { label: "Tennis", to: "/tennis" },
];

// Only links that actually resolve to a route in App.jsx.
const SUPPORT_LINKS = [
  { label: "All Categories", to: "/all-categories" },
  { label: "Shipping Policy", to: "/shipping" },
  { label: "Returns & Exchanges", to: "/return" },
  { label: "My Account", to: "/Account" },
  { label: "Change Password", to: "/changepassword" },
];

const COMPANY_LINKS = [
  { label: "Our Story", to: "/our-story" },
  { label: "Terms of Use", to: "/term" },
  { label: "Privacy Policy", to: "/privacy" },
];

const SOCIALS = [
  { label: "Instagram", icon: "fa-brands fa-instagram", href: "https://instagram.com/sportsmart" },
  { label: "Facebook", icon: "fa-brands fa-facebook", href: "https://facebook.com/sportsmart" },
  { label: "X (Twitter)", icon: "fa-brands fa-x-twitter", href: "https://x.com/sportsmart" },
  { label: "YouTube", icon: "fa-brands fa-youtube", href: "https://youtube.com/@sportsmart" },
];

const APP_STORE_URL = "https://apps.apple.com/app/sportsmart";
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.sportsmart";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-root">
      {/* ---------- Trust strip ---------- */}
      <div className="footer-trust">
        <div className="footer-trust-inner">
          {TRUST_ITEMS.map((t) => (
            <span key={t.label} className="footer-trust-item">
              <i className={t.icon} aria-hidden="true" />
              {t.label}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- Main columns ---------- */}
      <div className="footer-main">
        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" aria-label="SportsMart home" className="footer-logo">
            <img src={logoDark} alt="SportsMart" className="footer-logo-img" />
          </Link>

          <p className="footer-tagline">Gear Up. Game On.</p>
          <p className="footer-blurb">
            Premium sports gear for every athlete, every level — from beginners
            to pros.
          </p>

          <div className="footer-socials">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="footer-social"
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className={s.icon} aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="footer-downloads">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download SportsMart on the App Store"
            >
              <img
                src={appstore}
                alt="Download on the App Store"
                className="footer-download-icon"
              />
            </a>
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get SportsMart on Google Play"
            >
              <img
                src={googleplay}
                alt="Get it on Google Play"
                className="footer-download-icon"
              />
            </a>
          </div>
        </div>

        {/* Shop — Brands + Sports */}
        <nav className="footer-col" aria-label="Shop">
          <h4 className="footer-col-title">Shop</h4>

          <div className="footer-sublist">
            <h5 className="footer-sublist-title">Top Brands</h5>
            <ul className="footer-list">
              {BRANDS.map((b) => (
                <li key={b.label}>
                  <Link to={b.to}>{b.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-sublist">
            <h5 className="footer-sublist-title">Trending Sports</h5>
            <ul className="footer-list">
              {SPORTS.map((s) => (
                <li key={s.label}>
                  <Link to={s.to}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Support — only real routes */}
        <nav className="footer-col" aria-label="Support">
          <h4 className="footer-col-title">Support</h4>
          <ul className="footer-list">
            {SUPPORT_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company */}
        <nav className="footer-col" aria-label="Company">
          <h4 className="footer-col-title">Company</h4>
          <ul className="footer-list">
            {COMPANY_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="footer-col footer-contact">
          <h4 className="footer-col-title">Get in Touch</h4>

          <a href="mailto:sportsmart@gmail.com" className="footer-contact-item">
            <i className="fa-solid fa-envelope" aria-hidden="true" />
            <span>sportsmart@gmail.com</span>
          </a>

          <a href="tel:+918539859375" className="footer-contact-item">
            <i className="fa-solid fa-phone" aria-hidden="true" />
            <span>(+91) 8539859375</span>
          </a>

          <a
            href="https://wa.me/918539859375"
            className="footer-contact-item"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-whatsapp" aria-hidden="true" />
            <span>WhatsApp support</span>
          </a>

          <p className="footer-address">
            <i className="fa-solid fa-location-dot" aria-hidden="true" />
            <span>
              SportsMart Sports Pvt. Ltd.
              <br />
              India
            </span>
          </p>
        </div>
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className="footer-bottom">
        <p className="footer-copy">
          © {year} SportsMart. All rights reserved.
        </p>

        <div className="footer-payments" aria-label="Accepted payment methods">
          <i className="fa-brands fa-cc-visa" aria-label="Visa" />
          <i className="fa-brands fa-cc-mastercard" aria-label="Mastercard" />
          <i className="fa-brands fa-cc-amex" aria-label="American Express" />
          <span className="footer-pay-pill">UPI</span>
          <span className="footer-pay-pill">Net Banking</span>
          <span className="footer-pay-pill">COD</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;