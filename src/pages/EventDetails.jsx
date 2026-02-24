import { useParams, useNavigate } from "react-router-dom";
import { EVENTS, BLOCKS, DEPARTMENTS } from "../data/events";
import { getEventIcon } from "../utils/icons";
import {
  ArrowLeft,
  Phone,
  DoorOpen,
  Building,
  User,
  Map as MapIcon,
  GraduationCap,
} from "lucide-react";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // O(1) Instant Lookup! No more array searching!
  const evt = EVENTS[id];

  if (!evt) {
    return (
      <div
        className="container"
        style={{ textAlign: "center", marginTop: "4rem" }}
      >
        <h2>Event not found</h2>
        <button onClick={() => navigate("/events")} className="btn-primary">
          Back to Events
        </button>
      </div>
    );
  }

  const isCulturalOrFun = evt.categoryId === "cultural";
  const isHackathon = evt.categoryId === "hackathon";

  const backLink = isHackathon
    ? "/events?section=hackathon"
    : isCulturalOrFun
      ? "/events?section=cultural"
      : `/events?section=tech&dept=${encodeURIComponent(evt.deptId)}`;
  const backText = isHackathon
    ? "Hackathon"
    : isCulturalOrFun
      ? "Cultural & Fun Events"
      : "Technical Events";

  const blockName = (evt.blockId && BLOCKS[evt.blockId]?.name) || "TBD";
  const deptName = DEPARTMENTS[evt.deptId]?.name || evt.deptId;

  return (
    <>
      <div style={{ paddingTop: "2rem", paddingBottom: "1rem" }}>
        <button
          onClick={() => navigate(backLink)}
          className="back-btn"
          style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
        >
          <ArrowLeft size={20} /> {backText}
        </button>
      </div>

      <div
        className="glass-panel event-details-card"
        style={{ maxWidth: "800px", margin: "1rem auto", padding: "0.75rem" }}
      >
        <h2
          id="detail-title"
          className="detail-title"
          style={{
            fontSize: "2rem",
            marginBottom: "0.5rem",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: "var(--text-primary)",
          }}
        >
          {getEventIcon(evt.title)}
          <span>{evt.title}</span>
        </h2>

        <p
          id="detail-dept"
          className="detail-dept"
          style={{
            color: "var(--accent-primary)",
            letterSpacing: "2px",
            textTransform: "uppercase",
            marginBottom: "1rem",
            fontWeight: "bold",
            marginTop: "0.25rem",
          }}
        >
          {deptName}
        </p>

        <div
          className="detail-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1rem",
          }}
        >
          {evt.faculty?.name && (
            <div className="detail-item">
              <span
                className="label"
                style={{
                  display: "block",
                  color: "var(--text-secondary)",
                  fontSize: "0.9rem",
                  marginBottom: "4px",
                }}
              >
                Faculty Coordinator
              </span>
              <div
                className="value"
                id="detail-faculty"
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <User size={16} />
                {evt.faculty.name}
              </div>
              {evt.faculty.mobile && (
                <div
                  id="detail-fphone"
                  style={{
                    marginTop: "4px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <Phone size={14} />
                  <a
                    href={`tel:${evt.faculty.mobile}`}
                    style={{
                      color: "var(--accent-secondary)",
                      textDecoration: "none",
                    }}
                  >
                    {evt.faculty.mobile}
                  </a>
                </div>
              )}
            </div>
          )}

          {evt.student?.name && (
            <div className="detail-item">
              <span
                className="label"
                style={{
                  display: "block",
                  color: "var(--text-secondary)",
                  fontSize: "0.9rem",
                  marginBottom: "4px",
                }}
              >
                Student Coordinator
              </span>
              <div
                className="value"
                id="detail-student"
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <GraduationCap size={16} />
                {evt.student.name}
              </div>
              {evt.student.mobile && (
                <div
                  id="detail-sphone"
                  style={{
                    marginTop: "4px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <Phone size={14} />
                  <a
                    href={`tel:${evt.student.mobile}`}
                    style={{
                      color: "var(--accent-secondary)",
                      textDecoration: "none",
                    }}
                  >
                    {evt.student.mobile}
                  </a>
                </div>
              )}
            </div>
          )}

          {evt.venue && (
            <div className="detail-item">
              <span
                className="label"
                style={{
                  display: "block",
                  color: "var(--text-secondary)",
                  fontSize: "0.9rem",
                  marginBottom: "4px",
                }}
              >
                Room No
              </span>
              <div
                className="value"
                id="detail-venue"
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <DoorOpen size={16} />
                {evt.venue}
              </div>
            </div>
          )}

          {evt.blockId && (
            <div className="detail-item">
              <span
                className="label"
                style={{
                  display: "block",
                  color: "var(--text-secondary)",
                  fontSize: "0.9rem",
                  marginBottom: "4px",
                }}
              >
                Block
              </span>
              <div
                className="value"
                id="detail-block"
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Building size={16} />
                {blockName}
              </div>
            </div>
          )}
        </div>

        {evt.blockId && (
          <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
            <button
              id="view-map-btn"
              className="btn-primary"
              onClick={() =>
                navigate(`/map?block=${evt.blockId}&back=details&id=${evt.id}`)
              }
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <MapIcon size={16} />
              View on Map
            </button>
          </div>
        )}
      </div>
    </>
  );
}
