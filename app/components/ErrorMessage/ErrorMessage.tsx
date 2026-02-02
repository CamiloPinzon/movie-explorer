type Props = {
  message: string;
  onClose: () => void;
};

export default function ErrorMessage({ message, onClose }: Props) {
  return (
    <div
      role="alert"
      style={{
        padding: "1rem",
        backgroundColor: "#fee2e2",
        border: "1px solid #ef4444",
        borderRadius: "0.5rem",
        color: "#b91c1c",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "1rem",
      }}
    >
      <span>
        <strong>Error:</strong> {message}
      </span>
      <button
        onClick={onClose}
        style={{
          background: "none",
          border: "none",
          fontSize: "1.25rem",
          cursor: "pointer",
          color: "#b91c1c",
        }}
        aria-label="Close error message"
      >
        &times;
      </button>
    </div>
  );
}
