import "./PageLoader.css";

function PageLoader({ label = "Loading" }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <svg className="loader-mark" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="var(--brand)" />
        <path
          d="M43 20C38 14 21 14 21 24C21 33 43 30 43 40C43 51 26 51 21 44"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="16" r="5" fill="var(--highlight)" />
      </svg>
      <p className="loader-text">{label}</p>
      <span className="loader-bar" aria-hidden="true" />
    </div>
  );
}

export default PageLoader;