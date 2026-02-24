import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { EVENTS } from "../data/events";
import { getEventIcon } from "../utils/icons";
import {
  ArrowLeft,
  User,
  GraduationCap,
  MapPin,
  Building2,
  Search,
} from "lucide-react";

export default function Events() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const sectionParam = searchParams.get("section") || "tech";
  const [searchQuery, setSearchQuery] = useState("");

  const [section, setSection] = useState(
    sectionParam === "cultural" ? "cultural" : "tech",
  );

  const desiredOrder = [
    "CSE & CST",
    "CSM/CSD/CIC",
    "IT & AIML",
    "ECE & ECT",
    "EEE",
    "MECH",
    "CIVIL",
    "MBA",
    "Diploma",
  ];
  const techDepts = desiredOrder;
  const deptParam = searchParams.get("dept");
  const [activeDept, setActiveDept] = useState(
    deptParam && techDepts.includes(deptParam) ? deptParam : techDepts[0],
  );

  // Sync state with URL param
  useEffect(() => {
    if (sectionParam === "cultural") {
      setSection("cultural");
    } else {
      setSection("tech");
    }

    if (deptParam && techDepts.includes(deptParam)) {
      setActiveDept(deptParam);
    }
  }, [sectionParam, deptParam, techDepts]);

  const handleSectionChange = (newSection) => {
    setSection(newSection);
    const newParams = { section: newSection };
    if (newSection === "tech") {
      newParams.dept = activeDept;
    }
    setSearchParams(newParams, { replace: true });
  };

  const handleDeptChange = (dept) => {
    setActiveDept(dept);
    setSearchParams({ section: "tech", dept: dept }, { replace: true });
  };

  // Prepare normalized data
  const allEventsArray = Object.values(EVENTS);

  const lowerQuery = searchQuery.toLowerCase();
  const searchResults = searchQuery
    ? allEventsArray
        .filter((evt) => {
          return (
            evt.title?.toLowerCase().includes(lowerQuery) ||
            evt.faculty?.name?.toLowerCase().includes(lowerQuery) ||
            evt.student?.name?.toLowerCase().includes(lowerQuery) ||
            evt.venue?.toLowerCase().includes(lowerQuery) ||
            evt.deptId?.toLowerCase().includes(lowerQuery)
          );
        })
        .sort((a, b) => a.title.localeCompare(b.title))
    : [];

  const techEvents = allEventsArray
    .filter((e) => e.categoryId === "tech" && e.deptId === activeDept)
    .sort((a, b) => a.title.localeCompare(b.title));

  const culturalEvents = allEventsArray
    .filter((e) => e.categoryId === "cultural" || e.categoryId === "hackathon")
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <>
      <button
        onClick={() => navigate("/")}
        className="back-btn"
        style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
      >
        <ArrowLeft size={20} /> Home
      </button>

      <header
        className="hero-section"
        style={{ minHeight: "20vh", paddingTop: "4rem" }}
      >
        <h1 className="hero-title" style={{ fontSize: "2rem" }}>
          Event Schedule
        </h1>
        <p className="hero-tagline">EXPLORE THE FUTURE</p>
      </header>

      <div
        style={{
          width: "90%",
          maxWidth: "600px",
          margin: "0 auto 2rem auto",
          position: "relative",
        }}
      >
        <Search
          size={18}
          style={{
            position: "absolute",
            left: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--text-secondary)",
          }}
        />
        <input
          type="text"
          className="search-input"
          placeholder="Search events, faculty, venue..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {!searchQuery && (
        <div
          className="day-toggle-container glass-panel"
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
          }}
        >
          <button
            className={`day-btn ${section === "tech" ? "active" : ""}`}
            onClick={() => handleSectionChange("tech")}
            style={{ flex: 1, textAlign: "center", margin: 0 }}
          >
            Technical Events
          </button>
          <button
            className={`day-btn ${section === "cultural" ? "active" : ""}`}
            onClick={() => handleSectionChange("cultural")}
            style={{ flex: 1, textAlign: "center", margin: 0 }}
          >
            Central & Cultural
          </button>
        </div>
      )}

      {searchQuery ? (
        <div id="search-results-section" style={{ marginTop: "1rem" }}>
          <h2
            style={{
              borderBottom: "1px solid var(--accent-primary)",
              paddingBottom: "0.5rem",
              marginBottom: "1.5rem",
              color: "var(--accent-primary)",
            }}
          >
            Search Results ({searchResults.length})
          </h2>
          <div className="accordion-container">
            {searchResults.length > 0 ? (
              searchResults.map((evt) => <EventCard key={evt.id} evt={evt} />)
            ) : (
              <p
                style={{
                  textAlign: "center",
                  color: "var(--text-secondary)",
                  padding: "2rem",
                }}
              >
                No events found matching "{searchQuery}"
              </p>
            )}
          </div>
        </div>
      ) : (
        <>
          {section === "tech" && (
            <div id="tech-section">
              <div
                className="dept-tabs-sticky"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <h2
                  style={{
                    borderBottom: "1px solid var(--accent-primary)",
                    paddingBottom: "0.5rem",
                    margin: 0,
                    color: "var(--accent-primary)",
                  }}
                >
                  Technical Events
                </h2>
                <div className="dept-tabs-scroll-container">
                  <div className="dept-tabs-list">
                    {techDepts.map((dept) => (
                      <button
                        key={dept}
                        className={`dept-tab-btn ${activeDept === dept ? "active" : ""}`}
                        onClick={() => handleDeptChange(dept)}
                      >
                        {dept}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="accordion-container"
                style={{ minHeight: "50vh" }}
              >
                {techEvents.map((evt) => (
                  <EventCard key={evt.id} evt={evt} />
                ))}
              </div>
            </div>
          )}

          {section === "cultural" && (
            <div id="cultural-section">
              <h2
                style={{
                  borderBottom: "1px solid var(--accent-secondary)",
                  paddingBottom: "0.5rem",
                  marginBottom: "1.5rem",
                  color: "var(--accent-secondary)",
                }}
              >
                Central & Cultural Events
              </h2>
              <div className="accordion-container">
                {culturalEvents.map((evt) => (
                  <EventCard key={evt.id} evt={evt} />
                ))}
              </div>
            </div>
          )}
        </>
      )}

      <div style={{ height: "100px" }}></div>
    </>
  );
}

function EventCard({ evt }) {
  const navigate = useNavigate();
  const id = evt.id;

  const handleClick = () => {
    if (id) {
      navigate(`/event/${id}`);
    }
  };

  return (
    <div
      className="dept-card"
      onClick={handleClick}
      style={{ cursor: id ? "pointer" : "default" }}
      title={id ? "Click for event details" : ""}
    >
      <div
        className="dept-name"
        style={{
          fontSize: "1.1rem",
          marginBottom: "8px",
          display: "flex",
          alignItems: "center",
        }}
      >
        {getEventIcon(evt.title)}
        {evt.title}
      </div>

      {evt.faculty?.name && (
        <div
          className="dept-info"
          style={{ display: "flex", alignItems: "center", gap: "8px" }}
        >
          <User size={16} /> {evt.faculty.name}
        </div>
      )}
      {evt.student?.name && (
        <div
          className="dept-info"
          style={{ display: "flex", alignItems: "center", gap: "8px" }}
        >
          <GraduationCap size={16} /> {evt.student.name}
        </div>
      )}
      {evt.venue && (
        <div
          className="dept-info"
          style={{ display: "flex", alignItems: "center", gap: "8px" }}
        >
          <MapPin size={16} /> {evt.venue}
        </div>
      )}
      {evt.categoryId === "tech" && evt.deptId && (
        <div
          className="dept-info"
          style={{ display: "flex", alignItems: "center", gap: "8px" }}
        >
          <Building2 size={16} /> {evt.deptId}
        </div>
      )}
    </div>
  );
}
