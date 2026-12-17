import { Link } from "react-router-dom";
import "./Terms.css";

const SECTIONS = [
  { num: "01", title: "Acceptance of Terms", body: "By using our website, you agree to these Terms of Use and our Privacy Policy. If you do not agree, please do not use the website." },
  { num: "02", title: "Eligibility", body: "You must be at least 18 years old to make a purchase on this website. If you are under 18, please use our services under the supervision of a parent or legal guardian." },
  { num: "03", title: "Account Responsibility", body: "You are responsible for maintaining the confidentiality of your account information and password. SportsMart is not liable for any loss or damage resulting from unauthorised use of your account." },
  { num: "04", title: "Intellectual Property", body: "All content, logos, and images on this site are the property of SportsMart or its partners. You may not use, reproduce, or distribute any content without permission." },
  { num: "05", title: "Product Information", body: "We strive to ensure product details, descriptions, and pricing are accurate. However, errors may occur, and SportsMart reserves the right to correct them without prior notice." },
  { num: "06", title: "Limitation of Liability", body: "SportsMart is not liable for any direct, indirect, or consequential damages that arise from the use or inability to use our website." },
  { num: "07", title: "Changes to Terms", body: "We reserve the right to modify these terms at any time. Continued use of the site after changes means you accept the new terms." },
  { num: "08", title: "Contact Us", body: "If you have any questions about our Terms of Use, contact us at sportsmart@gmail.com." },
];

function Terms() {
  return (
    <div className="page-root">
      <header className="page-hero">
        <Link to="/" className="page-back">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back to home
        </Link>
        <span className="page-tag">Legal</span>
        <h1 className="page-title">Terms of Use</h1>
        <p className="page-lead">
          Welcome to SportsMart. By accessing or using our website and services,
          you agree to comply with and be bound by the following terms. Please
          read them carefully.
        </p>
      </header>

      <div className="tm-grid">
        {SECTIONS.map((s) => (
          <article className="tm-card" key={s.num}>
            <span className="tm-card-num">{s.num}</span>
            <h2 className="tm-card-title">{s.title}</h2>
            <p className="tm-card-body">{s.body}</p>
          </article>
        ))}
      </div>

      <footer className="tm-footer">
        <p>Questions about these terms? Email us at <a href="mailto:sportsmart@gmail.com">sportsmart@gmail.com</a></p>
      </footer>
    </div>
  );
}

export default Terms;