import { Link } from "react-router-dom";
import "./Return.css";

const STEPS = [
  { n: 1, title: "Start request", desc: "Contact support with your order ID", icon: "fa-envelope" },
  { n: 2, title: "Ship it back", desc: "Use the return label we send you", icon: "fa-truck-fast" },
  { n: 3, title: "We inspect", desc: "Team confirms item condition", icon: "fa-magnifying-glass" },
  { n: 4, title: "Refund issued", desc: "Money back in 5–7 business days", icon: "fa-indian-rupee-sign" },
];

function Return() {
  return (
    <div className="page-root">
      <header className="page-hero">
        <Link to="/" className="page-back">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back to home
        </Link>
        <span className="page-tag">Support</span>
        <h1 className="page-title">Returns &amp; Exchanges</h1>
        <p className="page-lead">
          Not satisfied? We're here to help. This policy explains how returns,
          exchanges, and refunds work at SportsMart.
        </p>
      </header>

      <section className="rt-flow-section">
        <h2 className="rt-section-title">How it works</h2>
        <div className="rt-flow">
          {STEPS.map((s, i) => (
            <div className="rt-step" key={s.n}>
              <div className="rt-step-icon">
                <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
              </div>
              <div className="rt-step-num">{s.n}</div>
              <h3 className="rt-step-title">{s.title}</h3>
              <p className="rt-step-desc">{s.desc}</p>
              {i < STEPS.length - 1 && <span className="rt-step-connector" aria-hidden="true">→</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="rt-cols-section">
        <div className="rt-col rt-col--yes">
          <div className="rt-col-head">
            <i className="fa-solid fa-circle-check" aria-hidden="true" />
            <h3>Eligible for return</h3>
          </div>
          <ul>
            <li>Original condition (unused, unwashed, original packaging)</li>
            <li>Request within 30 days of delivery</li>
            <li>Proof of purchase (receipt or order confirmation)</li>
          </ul>
        </div>

        <div className="rt-col rt-col--no">
          <div className="rt-col-head">
            <i className="fa-solid fa-circle-xmark" aria-hidden="true" />
            <h3>Non-returnable</h3>
          </div>
          <ul>
            <li>Personalised items (custom jerseys, monogrammed products)</li>
            <li>Opened/used undergarments, socks, swimwear</li>
            <li>Items purchased on sale (unless defective)</li>
          </ul>
        </div>
      </section>

      <section className="rt-details">
        <article className="rt-detail">
          <h3>Exchange Policy</h3>
          <p>We offer exchanges for items that are defective, damaged, or if you received the wrong product. Exchange for the same item (subject to availability) or one of equal/lesser value with price adjustment.</p>
          <p>Exchange requests should be submitted within 30 days of receiving your order.</p>
        </article>
        <article className="rt-detail">
          <h3>Refunds</h3>
          <p>Once your return is processed, we'll issue a refund to the original payment method. Please allow 5–7 business days for the refund to appear in your account.</p>
        </article>
        <article className="rt-detail">
          <h3>Shipping fees</h3>
          <p>Shipping fees are non-refundable. If you receive a defective item or an incorrect product, we'll cover the cost of return shipping.</p>
        </article>
      </section>

      <footer className="rt-contact">
        <p>Need to start a return or exchange? Reach out:</p>
        <div className="rt-contact-links">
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

export default Return;