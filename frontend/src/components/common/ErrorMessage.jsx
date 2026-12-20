import "../../assets/css/common/PageFeedback.css";

export default function ErrorMessage({
  title = "Something went wrong",
  message = "Please try again.",
  onRetry,
  compact = false,
}) {
  return (
    <div className={`page-feedback ${compact ? "page-feedback-compact" : ""}`} role="alert">
      <div className="page-feedback-icon" aria-hidden="true">!</div>
      <h2 className="page-feedback-title">{title}</h2>
      <p className="page-feedback-text">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary btn-sm" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}