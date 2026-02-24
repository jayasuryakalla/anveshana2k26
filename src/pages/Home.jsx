import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content">
          <div className="hero-branding">
            <img
              src="/assets/anveshana_logo.png"
              alt="Anveshana Logo"
              className="hero-logo"
            />
            <h1 className="hero-title">ANVESHANA 2026</h1>
            <p className="hero-tagline">IN SEARCH OF TALENT</p>

            <div className="hero-meta">
              <span>📅 Feb 27–28 2026</span>
              <span className="divider">|</span>
              <span>📍 SITE</span>
            </div>
          </div>

          {/* Sponsor Slider */}
          <div className="sponsor-slider">
            <div className="slider-track">
              {/* Duplicate logos for seamless scrolling - 12 items */}
              {Array.from({ length: 12 }).map((_, i) => (
                <div className="slide" key={i}>
                  <img src="/assets/logo.png" alt="Sponsor" />
                </div>
              ))}
            </div>
          </div>

          <div className="event-stats glass-panel">
            <div className="stat">
              <h3>30+</h3>
              <p>Events</p>
            </div>
            <div className="stat">
              <h3>₹1L+</h3>
              <p>Prizes</p>
            </div>
            <div className="stat">
              <h3>10+</h3>
              <p>Departments</p>
            </div>
          </div>

          <div className="hero-cta-group">
            <button className="btn-primary" onClick={() => navigate("/events")}>
              Explore Events
            </button>
            <button className="btn-secondary" onClick={() => navigate("/map")}>
              Campus Map
            </button>
          </div>
        </div>
      </header>

      {/* Welcome Card */}
      <section className="welcome-card glass-panel">
        <h2>Welcome to the Future</h2>
        <p>
          Experience the ultimate fusion of technical innovation and cultural
          vibrancy.
        </p>
        <div
          className="welcome-actions"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <button
              className="chip-btn"
              onClick={() => navigate("/events?section=tech")}
            >
              Technical Events
            </button>
            <button
              className="chip-btn"
              onClick={() => navigate("/events?section=cultural")}
            >
              Cultural & Fun
            </button>
          </div>
          <button
            className="chip-btn hackathon-special-btn"
            onClick={() => navigate("/events?section=hackathon")}
            style={{ width: "fit-content", marginTop: "-0.5rem" }}
          >
            Hackathon
          </button>
        </div>
      </section>
    </>
  );
}
