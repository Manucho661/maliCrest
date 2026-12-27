import "../../assets/css/common/PageFeedback.css";

export default function AuthLoading({ message = "Loading...", compact = false }) {


    return (
        <div
            className={`page-feedback ${compact ? "page-feedback-compact" : ""}`}
            role="status"
            aria-live="polite"
        >
            <div className="spinner-border text-warning" aria-hidden="true"></div>
            <p className="page-feedback-text text-white">{message}</p>
        </div>
    );
}