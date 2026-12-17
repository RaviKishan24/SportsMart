import React, { useState } from "react";
import { toast } from "sonner";
import "./Subscribe.css";

function Subscribe() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address");
      return;
    }

    // TODO: wire up to your backend/newsletter API
    // await api.post("/subscribe", { email: trimmed });
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setEmail("");
      toast.success("You're on the list! Check your inbox soon.");
    }, 600);
  };

  return (
    <section className="subscribe-section">
      <div className="subscribe-container">
        <header className="subscribe-header">
          <span className="subscribe-kicker">Newsletter</span>
          <h2 className="subscribe-title">Stay Updated with SportsMart</h2>
          <p className="subscribe-subtitle">
            Get early access to new arrivals, exclusive offers, and
            members-only deals.
          </p>
        </header>

        <form className="subscribe-form" onSubmit={handleSubmit} noValidate>
          <div className="subscribe-input-box">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
              autoComplete="email"
              required
            />

            <button type="submit" className="btn subscribe-btn" disabled={submitting}>
              {submitting ? "Subscribing…" : "Subscribe"}
              {!submitting && (
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              )}
            </button>
          </div>

          <p className="subscribe-privacy">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </form>
      </div>
    </section>
  );
}

export default Subscribe;