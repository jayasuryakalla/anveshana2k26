import { useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowLeft, Plus, Minus, Info } from "lucide-react";
import { EVENTS, BLOCKS, DEPARTMENTS } from "../data/events";

// Fix Leaflet's default icon path issues in Webpack/Vite
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export default function Map() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const backParam = searchParams.get("back");
  const backId = searchParams.get("id");

  let backLink = "/";
  let backText = "Home";

  if (backParam === "events.html" || backParam === "events") {
    // legacy param support
    backLink = "/events";
    backText = "Events";
  } else if (backParam === "details") {
    if (backId) {
      backLink = `/event/${backId}`;
      backText = "Back to Details";
    }
  }

  const zoomIn = () => mapInstanceRef.current?.zoomIn();
  const zoomOut = () => mapInstanceRef.current?.zoomOut();

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // Initialize once

    // 1. Init Map
    const map = L.map(mapContainerRef.current, {
      crs: L.CRS.Simple,
      minZoom: -1.6,
      maxZoom: 2,
      zoomControl: false,
      attributionControl: false,
    });
    mapInstanceRef.current = map;

    // 2. Add Overlay
    const bounds = [
      [0, 0],
      [1542, 866],
    ];
    L.imageOverlay("/assets/campus_view.png", bounds).addTo(map);
    map.fitBounds(bounds);

    // 3. Add Marker if params exist
    const block = searchParams.get("block");
    const eventId = searchParams.get("id");

    if (block) {
      const blockData = BLOCKS[block];
      // Fallback coordinates if exactly missing
      const coords = blockData ? blockData.coords : [500, 500];

      if (coords) {
        const bName = blockData ? blockData.name : `Block ${block}`;
        let popupContent = `<b>${bName}</b>`;

        if (eventId) {
          // O(1) Fetching
          const evt = EVENTS[eventId];
          if (evt) {
            const deptName = DEPARTMENTS[evt.deptId]?.name || evt.deptId;
            popupContent = `
              <div style="text-align: center">
                <b style="color: var(--accent-primary)">${deptName}</b><br>
                Event: <b>${evt.title}</b><br>
                Room No: <b>${evt.venue || "TBD"}</b><br>
                Block: <b>${bName}</b>
              </div>
            `;
          }
        }

        const marker = L.marker(coords).addTo(map).bindPopup(popupContent);

        // Open popup after a delay to ensure map is ready
        setTimeout(() => marker.openPopup(), 500);
      }
    }

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [searchParams]);

  return (
    <>
      <button
        onClick={() => navigate(backLink)}
        className="back-btn"
        style={{
          marginBottom: "1rem",
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <ArrowLeft size={20} /> {backText}
      </button>

      <header
        className="hero-section"
        style={{ minHeight: "12vh", paddingTop: "3.5rem", gap: "0.25rem" }}
      >
        <h1 className="hero-title" style={{ fontSize: "2rem" }}>
          Campus Map
        </h1>
        <p className="hero-tagline">NAVIGATE THE VENUE</p>
      </header>

      <div
        id="map-container"
        className="glass-panel"
        style={{
          overflow: "hidden",
          position: "relative",
          height: "520px",
          width: "100%",
        }}
      >
        <div
          ref={mapContainerRef}
          style={{ width: "100%", height: "100%", zIndex: 1 }}
        ></div>

        <div className="map-controls">
          <button
            onClick={zoomIn}
            style={{
              display: "flex",
              alignItems: "center",
              justifyItems: "center",
            }}
          >
            <Plus size={20} />
          </button>
          <button
            onClick={zoomOut}
            style={{
              display: "flex",
              alignItems: "center",
              justifyItems: "center",
            }}
          >
            <Minus size={20} />
          </button>
        </div>
      </div>

      <div
        className="glass-panel"
        style={{ marginTop: "1rem", padding: "1rem", textAlign: "center" }}
      >
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.9rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          <Info size={16} /> Drag to pan. Pinch to zoom.
        </p>
      </div>

      <div style={{ height: "80px" }}></div>
    </>
  );
}
