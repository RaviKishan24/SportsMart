import { Link } from "react-router-dom";
import "./Story.css";

const STATS = [
  { value: "2024", label: "Founded" },
  { value: "3", label: "Top brands" },
  { value: "500+", label: "Products" },
  { value: "10k+", label: "Happy athletes" },
];

const VALUES = [
  { icon: "fa-truck-fast", title: "Fast & free delivery", desc: "On all orders above ₹999" },
  { icon: "fa-shield-halved", title: "Genuine products", desc: "From top global brands" },
  { icon: "fa-rotate-left", title: "Hassle-free returns", desc: "Within 30 days of delivery" },
  { icon: "fa-mobile-screen", title: "Mobile-first shopping", desc: "Seamless on any device" },
];

function Story() {
  return (
    <div className="page-root">
      <header className="page-hero">
        <Link to="/" className="page-back">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back to home
        </Link>
        <span className="page-tag">Company</span>
        <h1 className="page-title">Our Story</h1>
        <p className="page-lead">
          Founded in 2024, SportsMart was born out of a simple idea — to make
          high-quality sports gear accessible and affordable for everyone.
        </p>
      </header>

      <section className="st-stats" aria-label="SportsMart in numbers">
        {STATS.map((s) => (
          <div className="st-stat" key={s.label}>
            <span className="st-stat-val">{s.value}</span>
            <span className="st-stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      <article className="st-body">
        <section className="st-chapter">
          <span className="st-chapter-num">01</span>
          <div className="st-chapter-content">
            <h2>The Beginning</h2>
            <p>Whether you're a budding cricketer in a local park or a runner chasing your next marathon goal, we're here to support your journey. Our founders, passionate athletes themselves, saw a gap in the market — a place where premium brands were overpriced and local options lacked reliability.</p>
          </div>
        </section>

        <blockquote className="st-quote">
          <p>"Empower every sportsperson, no matter where they come from."</p>
          <cite>— The SportsMart Team</cite>
        </blockquote>

        <section className="st-chapter">
          <span className="st-chapter-num">02</span>
          <div className="st-chapter-content">
            <h2>Our Mission</h2>
            <p>To create a reliable, community-driven platform where athletes of all levels can find the right gear at the right price. From cricket bats to gym shoes, every product we offer is handpicked for performance, durability, and value.</p>
          </div>
        </section>

        <section className="st-chapter">
          <span className="st-chapter-num">03</span>
          <div className="st-chapter-content">
            <h2>What Makes Us Different</h2>
            <div className="st-values">
              {VALUES.map((v) => (
                <div className="st-value" key={v.title}>
                  <div className="st-value-icon">
                    <i className={`fa-solid ${v.icon}`} aria-hidden="true" />
                  </div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="st-thanks">
          <h2>Thank You</h2>
          <p>Every athlete has a story. And we're honoured to be a part of yours. Whether you're training, competing, or just staying fit — SportsMart is here to help you achieve more.</p>
        </section>
      </article>
    </div>
  );
}

export default Story;