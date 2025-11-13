import "../styles/button.css";

export default function Button({ text, variant = "primary", onClick, ariaLabel }) {
  return (
    <button
      className={`btn ${variant}`}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || text}
    >
      {text}
    </button>
  );
}
