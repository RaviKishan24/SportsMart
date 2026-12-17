import React from "react";
import "./WhyChooseUs.css";

function WhyChooseUs() {
  const features = [
    {
      icon: "fa-truck",
      title: "Free Delivery",
      desc: "Get free delivery on all orders across India.",
    },
    {
      icon: "fa-lock",
      title: "Secure Payment",
      desc: "100% secure payment with trusted gateways.",
    },
    {
      icon: "fa-rotate-left",
      title: "Easy Returns",
      desc: "Hassle-free returns within 7 days.",
    },
    {
      icon: "fa-star",
      title: "Quality Products",
      desc: "Top quality sports gear from trusted brands.",
    },
  ];

  return (
    <section className="why-section">
      <header className="why-header">
        <span className="why-kicker">The Promise</span>
        <h2 className="why-title">Why Choose SportsMart?</h2>
        <p className="why-subtitle">
          Everything you need to shop with confidence.
        </p>
      </header>

      <div className="why-container">
        {features.map((item) => (
          <div key={item.title} className="why-card">
            <div className="why-icon">
              <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
            </div>

            <div className="why-card-body">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;