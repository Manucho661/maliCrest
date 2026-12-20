import "../../assets/css/common/PageFeedback.css";
export default function EmptyState({
  title = "Nothing here yet",
  message,
  actionLabel,
  onAction,
  compact = false,
}) {
  return (
    <div className={`page-feedback ${compact ? "page-feedback-compact" : ""}`}>
      <div className="page-feedback-icon page-feedback-icon-muted" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 13l3-8h12l3 8" />
          <path d="M3 13v6h18v-6h-5a4 4 0 0 1-8 0H3z" />
        </svg>
      </div>
      <h2 className="page-feedback-title">{title}</h2>
      {message && <p className="page-feedback-text">{message}</p>}
      {actionLabel && onAction && (
        <button type="button" className="btn btn-primary btn-sm" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}