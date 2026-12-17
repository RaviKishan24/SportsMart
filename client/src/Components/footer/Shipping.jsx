import { Link } from "react-router-dom";
import "./Shipping.css";

const TIERS = [
  { name: "Standard", time: "5–7 days", cost: "Free", costNote: "on orders over ₹999", icon: "fa-truck", featured: false },
  { name: "Express", time: "2–3 days", cost: "₹99", costNote: "additional charges", icon: "fa-truck-fast", featured: true },
  { name: "Same-Day", time: "Same day", cost: "₹199", costNote: "orders before 12 PM", icon: "fa-bolt", featured: false },
];

const INFO = [
  { icon: "fa-box", title: "Order Processing", body: "All orders are processed within 1–2 business days, excluding weekends and holidays. You'll receive a tracking number via email once your order ships." },
  { icon: "fa-globe", title: "International Shipping", body: "We ship to India, USA, Canada, UK, and Australia. International orders may take longer and customs duties or import taxes may apply." },
  { icon: "fa-clock", title: "Delivery Time", body: "Delivery time varies based on location and shipping method. Delays may occur due to unforeseen circumstances like weather or customs." },
  { icon: "fa-triangle-exclamation", title: "Lost or Damaged", body: "Contact us immediately at sportsmart@gmail.com. We'll assist in resolving the issue and may issue a replacement or refund." },
];

function Shipping() {
  return (
    <div className="page-root">
      <header className="page-hero">
        <Link to="/" className="page-back">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back to home
        </Link>
        <span className="page-tag">Support</span>
        <h1 className="page-title">Shipping Policy</h1>
        <p className="page-lead">
          We deliver as quickly and efficiently as possible. Here's how
          shipping and delivery work at SportsMart.
        </p>
      </header>

      <section className="sh-tiers-section">
        <h2 className="sh-section-title">Shipping Options</h2>
        <div className="sh-tiers">
          {TIERS.map((t) => (
            <div className={`sh-tier ${t.featured ? "sh-tier--featured" : ""}`} key={t.name}>
              {t.featured && <span className="sh-tier-badge">Popular</span>}
              <div className="sh-tier-icon">
                <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
              </div>
              <h3 className="sh-tier-name">{t.name}</h3>
              <p className="sh-tier-time">
                <i className="fa-regular fa-clock" aria-hidden="true" /> {t.time}
              </p>
              <div className="sh-tier-cost">
                <span className="sh-tier-cost-main">{t.cost}</span>
                <span className="sh-tier-cost-note">{t.costNote}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sh-info-section">
        <h2 className="sh-section-title">Good to know</h2>
        <div className="sh-info-grid">
          {INFO.map((item) => (
            <article className="sh-info-card" key={item.title}>
              <div className="sh-info-icon">
                <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
              </div>
              <h3 className="sh-info-title">{item.title}</h3>
              <p className="sh-info-body">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="sh-note">
        <i className="fa-solid fa-circle-info" aria-hidden="true" />
        <div>
          <strong>Address accuracy:</strong> Please ensure your shipping address is correct when placing your order. We are not responsible for delays or undelivered packages due to incorrect address information.
        </div>
      </div>

      <footer className="sh-contact">
        <p>Questions about shipping? We're here to help.</p>
        <div className="sh-contact-links">
          <a href="mailto:sportsmart@gmail.com">
            <i className="fa-solid fa-envelope" aria-hidden="true" /> sportsmart@gmail.com
          </a>
          <a href="tel:+918539859375">
            <i className="fa-solid fa-phone" aria-hidden="true" /> (+91) 8539859375
          </a>
        </div>
      </footer>
    </div>
  );
}

export default Shipping;