import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Search, MapPin, AlertTriangle, Layers, ExternalLink } from "lucide-react";

// Custom colored leaflet markers using SVG data URIs
const createCustomIcon = (riskLevel) => {
  let color = "#16a34a"; // Green for Low
  if (riskLevel >= 80) color = "#dc2626"; // Red for High
  else if (riskLevel >= 60) color = "#d97706"; // Amber for Medium

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" width="28" height="42">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 9 12 24 12 24s12-15 12-24c0-6.63-5.37-12-12-12z" fill="${color}" stroke="#ffffff" stroke-width="2"/>
      <circle cx="12" cy="12" r="5" fill="#ffffff"/>
    </svg>
  `;

  return L.divIcon({
    className: "custom-leaflet-pin",
    html: svg,
    iconSize: [28, 42],
    iconAnchor: [14, 42],
    popupAnchor: [0, -38]
  });
};

export default function Map({ projects = [], onSelectProject }) {
  const [riskFilter, setRiskFilter] = useState("All");
  const [locationSearch, setLocationSearch] = useState("");

  const filteredProjects = projects.filter((project) => {
    const matchesRisk =
      riskFilter === "All" ||
      (riskFilter === "High Risk" && project.risk >= 80) ||
      (riskFilter === "Medium Risk" && project.risk >= 60 && project.risk < 80) ||
      (riskFilter === "Low Risk" && project.risk < 60);

    const matchesLoc =
      !locationSearch ||
      project.district.toLowerCase().includes(locationSearch.toLowerCase()) ||
      project.name.toLowerCase().includes(locationSearch.toLowerCase()) ||
      project.state.toLowerCase().includes(locationSearch.toLowerCase());

    return matchesRisk && matchesLoc;
  });

  return (
    <div className="geo-map-wrapper">
      {/* Map Control Header Bar */}
      <div className="map-toolbar">
        <div className="map-toolbar-left">
          <div className="map-title-box">
            <h3>Geographic Risk Map</h3>
            <p>Explore flagged MPLADS projects by location and risk level.</p>
          </div>
        </div>

        <div className="map-toolbar-right">
          {/* Location Search Input */}
          <div className="map-search-input">
            <Search size={15} className="search-icon" />
            <input
              type="text"
              placeholder="Search location or district..."
              value={locationSearch}
              onChange={(e) => setLocationSearch(e.target.value)}
            />
          </div>

          {/* Risk Level Pills */}
          <div className="map-risk-pills">
            {["All", "High Risk", "Medium Risk", "Low Risk"].map((filter) => (
              <button
                key={filter}
                className={`risk-pill ${riskFilter === filter ? "active" : ""}`}
                onClick={() => setRiskFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="map-container-box">
        <MapContainer
          center={[12.7, 76.7]}
          zoom={8}
          scrollWheelZoom={false}
          style={{ height: "100%", width: "100%", borderRadius: "12px" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {filteredProjects.map((proj) => (
            <Marker
              key={proj.id}
              position={[proj.lat, proj.lng]}
              icon={createCustomIcon(proj.risk)}
            >
              <Popup>
                <div className="map-popup-card">
                  <div className="popup-header">
                    <span
                      className={`popup-badge ${
                        proj.risk >= 80 ? "high" : proj.risk >= 60 ? "medium" : "low"
                      }`}
                    >
                      {proj.riskLevel} ({proj.risk}/100)
                    </span>
                    <span className="popup-category">{proj.category}</span>
                  </div>

                  <h4 className="popup-title">{proj.name}</h4>
                  <p className="popup-loc">
                    <MapPin size={12} style={{ marginRight: 3 }} />
                    {proj.district}, {proj.state}
                  </p>

                  <div className="popup-cost mono-num">{proj.cost}</div>

                  <p className="popup-reason">
                    <AlertTriangle size={12} style={{ marginRight: 4, color: "#dc2626" }} />
                    {proj.reason}
                  </p>

                  <button
                    className="popup-investigate-btn"
                    onClick={() => onSelectProject(proj)}
                  >
                    Investigate Project <ExternalLink size={13} style={{ marginLeft: 4 }} />
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}