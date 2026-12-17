import React from "react";
import { useNavigate } from "react-router-dom";
import goal from "../assets/crowsel/goal.webp";
import "./OurGoal.css";

function OurGoal() {
  const navigate = useNavigate();

  return (
    <section className="goal-container">
      <header className="goal-header">
        <span className="goal-kicker">Our Goal</span>
        <h2 className="goal-heading">Empowering Every Athlete</h2>
      </header>

      <div className="goal-content">
        {/* LEFT: image */}
        <div className="goal-image">
          <img
            src={goal}
            alt="Empowering every athlete at SportsMart"
            loading="lazy"
          />
        </div>

        {/* RIGHT: text */}
        <div className="goal-text">
          <p className="goal-lead">
            At <strong>SportsMart</strong>, our mission is to provide
            high-quality sports products that inspire people to stay active,
            healthy, and confident. We aim to make sports accessible to
            everyone — from beginners to professionals.
          </p>

          <p>
            We believe that sports can change lives. That's why we're committed
            to delivering the best equipment, latest trends, and unbeatable
            value to our customers.
          </p>

          <button
            type="button"
            onClick={() => navigate("/all-categories")}
            className="btn goal-btn"
          >
            Explore Products
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default OurGoal;