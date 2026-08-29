import React from "react";
import {
  Search,
  Download,
  Clock,
  User,
  Menu,
  Bell,
  Sparkles
} from "lucide-react";

export default function TopBar({
  activeView,
  searchQuery,
  setSearchQuery,
  onExportReport,
  setMobileOpen
}) {
  const getBreadcrumb = () => {
    switch (activeView) {
      case "overview":
        return { title: "Investigation Overview", path: "MPLADS Investigator / Overview" };
      case "investigate":
        return { title: "Project Diagnostics", path: "MPLADS Investigator / Investigate" };
      case "projects":
        return { title: "Projects Catalog", path: "MPLADS Investigator / Projects" };
      case "map":
        return { title: "Geographic Risk Map", path: "MPLADS Investigator / Map" };
      case "analytics":
        return { title: "Expenditure Analytics", path: "MPLADS Investigator / Analytics" };
      case "reports":
        return { title: "Investigation Reports", path: "MPLADS Investigator / Reports" };
      case "datasources":
        return { title: "Data Sources & Lineage", path: "MPLADS Investigator / Data Sources" };
      case "methodology":
        return { title: "Detection Methodology", path: "MPLADS Investigator / Methodology" };
      default:
        return { title: "Overview", path: "MPLADS Investigator / Overview" };
    }
  };

  const breadcrumb = getBreadcrumb();

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="mobile-menu-trigger"
          onClick={() => setMobileOpen(true)}
          title="Open Menu"
        >
          <Menu size={20} />
        </button>

        <div className="topbar-titles">
          <span className="topbar-breadcrumb">{breadcrumb.path}</span>
          <h2 className="topbar-page-title">{breadcrumb.title}</h2>
        </div>
      </div>

      <div className="topbar-right">
        {/* Global Search Bar */}
        <div className="topbar-search">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search projects, districts, MPs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              className="clear-search-btn"
              onClick={() => setSearchQuery("")}
            >
              ×
            </button>
          )}
        </div>

        {/* Data Freshness Indicator */}
        <div className="topbar-freshness" title="Data synchronization schedule">
          <Clock size={14} className="freshness-icon" />
          <span>Updated Today, 08:30 AM</span>
        </div>

        {/* Export Report Action */}
        <button className="export-report-btn" onClick={onExportReport}>
          <Download size={15} />
          <span>Export Report</span>
        </button>

        {/* Notification Bell */}
        <button className="topbar-icon-btn" title="Recent AI Alerts">
          <Bell size={18} />
          <span className="notification-badge" />
        </button>

        {/* User Profile */}
        <div className="user-profile">
          <div className="avatar">
            <User size={16} />
          </div>
          <div className="user-details">
            <span className="user-name">Investigator</span>
            <span className="user-role">Civic Intelligence</span>
          </div>
        </div>
      </div>
    </header>
  );
}
