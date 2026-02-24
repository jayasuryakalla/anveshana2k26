import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Help() {
  const navigate = useNavigate();

  return (
    <>
      <div style={{ padding: "1rem" }}>
        <button
          onClick={() => navigate("/")}
          className="back-btn"
          style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
        >
          <ArrowLeft size={20} /> Home
        </button>
      </div>

      <header style={{ paddingBottom: "0.5rem", textAlign: "center" }}>
        <h1 className="neon-text">Participant Help Desk</h1>
      </header>

      <div
        className="glass-panel"
        style={{ padding: "1.5rem", maxWidth: "800px", margin: "1rem auto" }}
      >
        <h2
          style={{ marginBottom: "1.5rem", color: "var(--accent-secondary)" }}
        >
          Emergency Contacts
        </h2>

        <div className="info-item" style={{ marginBottom: "1rem" }}>
          <span
            className="info-label"
            style={{ display: "block", fontWeight: "bold" }}
          >
            General Enquiry
          </span>
          <span className="info-value">98765 43210</span>
        </div>

        <div className="info-item" style={{ marginBottom: "1rem" }}>
          <span
            className="info-label"
            style={{ display: "block", fontWeight: "bold" }}
          >
            Medical Assistance
          </span>
          <span className="info-value">Block A - Ground Floor</span>
        </div>

        <div className="info-item" style={{ marginBottom: "1rem" }}>
          <span
            className="info-label"
            style={{ display: "block", fontWeight: "bold" }}
          >
            Transport Help
          </span>
          <span className="info-value">91234 56789</span>
        </div>

        <h2 style={{ margin: "2rem 0 1rem", color: "var(--accent-primary)" }}>
          FAQ
        </h2>

        <details style={{ marginBottom: "1rem", cursor: "pointer" }}>
          <summary className="accordion-header">Where can I register?</summary>
          <div style={{ padding: "1rem", color: "var(--text-secondary)" }}>
            Registration desks are available at the Main Entrance and C-Block
            Lobby.
          </div>
        </details>

        <details style={{ marginBottom: "1rem", cursor: "pointer" }}>
          <summary className="accordion-header">Is lunch provided?</summary>
          <div style={{ padding: "1rem", color: "var(--text-secondary)" }}>
            Yes, lunch coupons are provided in your registration kit. Food court
            is behind Block B.
          </div>
        </details>

        <details style={{ marginBottom: "1rem", cursor: "pointer" }}>
          <summary className="accordion-header">Where is the washroom?</summary>
          <div style={{ padding: "1rem", color: "var(--text-secondary)" }}>
            Washrooms are located on every floor near the staircases.
          </div>
        </details>
      </div>
    </>
  );
}
