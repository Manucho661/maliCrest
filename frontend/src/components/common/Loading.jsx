import "../../assets/css/common/PageFeedback.css";

export default function Loading({ message = "Loading...", compact = false }) {
  return (
    <div
      className={`page-feedback ${compact ? "page-feedback-compact" : ""}`}
      role="status"
      aria-live="polite"
    >
      <div className="spinner-border text-primary" aria-hidden="true"></div>
      <p className="page-feedback-text">{message}</p>
    </div>
  );
}