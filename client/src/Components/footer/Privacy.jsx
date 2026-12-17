import { Link } from "react-router-dom";
import "./Privacy.css";

const TOC = [
  { id: "information-we-collect", label: "Information We Collect" },
  { id: "how-we-use", label: "How We Use Your Information" },
  { id: "data-sharing", label: "Data Sharing & Third Parties" },
  { id: "your-rights", label: "Your Rights" },
  { id: "cookies", label: "Cookies & Tracking" },
  { id: "data-security", label: "Data Security" },
  { id: "policy-changes", label: "Changes to This Policy" },
  { id: "contact-us", label: "Contact Us" },
];

function Privacy() {
  return (
    <div className="page-root">
      <header className="page-hero">
        <Link to="/" className="page-back">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back to home
        </Link>
        <span className="page-tag">Legal</span>
        <h1 className="page-title">Privacy Policy</h1>
        <p className="page-lead">
          At SportsMart, we value your privacy and are committed to protecting
          your personal information. This policy explains how we collect, use,
          and safeguard your data.
        </p>
        <span className="pv-meta">
          <i className="fa-regular fa-clock" aria-hidden="true" /> Last updated: December 2024
        </span>
      </header>

      <div className="pv-layout">
        <aside className="pv-toc" aria-label="Table of contents">
          <h2 className="pv-toc-title">On this page</h2>
          <ol className="pv-toc-list">
            {TOC.map((item, i) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>
                  <span className="pv-toc-num">{String(i + 1).padStart(2, "0")}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article className="pv-content">
          <section id="information-we-collect" className="pv-section">
            <h2><span className="pv-num">01</span> Information We Collect</h2>
            <p>We collect information you provide directly to us when you:</p>
            <ul>
              <li>Create an account</li>
              <li>Make a purchase</li>
              <li>Sign up for our newsletter</li>
              <li>Contact customer support</li>
            </ul>
            <p>The types of personal information we collect may include your name, email address, phone number, shipping address, and payment details.</p>
          </section>

          <section id="how-we-use" className="pv-section">
            <h2><span className="pv-num">02</span> How We Use Your Information</h2>
            <p>We use your data to:</p>
            <ul>
              <li>Process and fulfil your orders</li>
              <li>Improve your shopping experience</li>
              <li>Communicate with you about offers, products, and promotions</li>
              <li>Ensure secure transactions and prevent fraud</li>
            </ul>
          </section>

          <section id="data-sharing" className="pv-section">
            <h2><span className="pv-num">03</span> Data Sharing &amp; Third Parties</h2>
            <p>We never sell your personal data. We may share information with trusted third parties who help us operate our website and deliver services — payment processors, delivery partners, and marketing tools.</p>
          </section>

          <section id="your-rights" className="pv-section">
            <h2><span className="pv-num">04</span> Your Rights</h2>
            <p>You have the right to access, update, or delete your personal data. You can opt out of marketing emails at any time by clicking "unsubscribe" at the bottom of our messages.</p>
          </section>

          <section id="cookies" className="pv-section">
            <h2><span className="pv-num">05</span> Cookies &amp; Tracking</h2>
            <p>We use cookies to personalise your experience and analyse website traffic. You can control cookie settings through your browser preferences.</p>
          </section>

          <section id="data-security" className="pv-section">
            <h2><span className="pv-num">06</span> Data Security</h2>
            <p>We implement industry-standard measures to protect your data. However, no system is 100% secure, so we encourage you to use strong passwords and protect your devices.</p>
          </section>

          <section id="policy-changes" className="pv-section">
            <h2><span className="pv-num">07</span> Changes to This Policy</h2>
            <p>We may update this policy from time to time. Changes will be posted on this page with a revised date.</p>
          </section>

          <section id="contact-us" className="pv-section">
            <h2><span className="pv-num">08</span> Contact Us</h2>
            <p>If you have any questions about our privacy practices, contact us at <strong>sportsmart@gmail.com</strong>.</p>
          </section>
        </article>
      </div>
    </div>
  );
}

export default Privacy;