import React from "react";
import {
  LayoutDashboard,
  SearchCheck,
  FolderKanban,
  MapPin,
  BarChart3,
  FileText,
  Database,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Activity
} from "lucide-react";

export default function Sidebar({
  activeView,
  setActiveView,
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen
}) {
  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "investigate", label: "Investigate", icon: SearchCheck },
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "map", label: "Map", icon: MapPin },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "reports", label: "Reports", icon: FileText }
  ];

  const utilityItems = [
    { id: "datasources", label: "Data Sources", icon: Database },
    { id: "methodology", label: "Methodology", icon: BookOpen }
  ];

  const handleSelect = (id) => {
    setActiveView(id);
    if (mobileOpen) setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile overlay backdrop */}
      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`sidebar ${collapsed ? "collapsed" : ""} ${
          mobileOpen ? "mobile-open" : ""
        }`}
      >
        {/* Header Branding */}
        <div className="sidebar-header">
          <div className="brand-icon">
            <ShieldAlert size={20} className="shield-icon" />
          </div>
          {!collapsed && (
            <div className="brand-text">
              <h1 className="brand-title">MPLADS</h1>
              <span className="brand-subtitle-badge">INVESTIGATOR</span>
              <p className="brand-subtitle">Public Expenditure Intelligence</p>
            </div>
          )}

          <button
            className="collapse-btn"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="sidebar-nav">
          {!collapsed && <div className="nav-section-title">NAVIGATION</div>}
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${isActive ? "active" : ""}`}
                onClick={() => handleSelect(item.id)}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={18} className="nav-icon" />
                {!collapsed && <span className="nav-label">{item.label}</span>}
                {!collapsed && isActive && <div className="active-indicator" />}
              </button>
            );
          })}

          <div className="nav-divider" />

          {!collapsed && <div className="nav-section-title">TRANSPARENCY</div>}
          {utilityItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${isActive ? "active" : ""}`}
                onClick={() => handleSelect(item.id)}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={18} className="nav-icon" />
                {!collapsed && <span className="nav-label">{item.label}</span>}
                {!collapsed && isActive && <div className="active-indicator" />}
              </button>
            );
          })}
        </nav>

        {/* Bottom Status Panel */}
        <div className="sidebar-footer">
          <div className="status-indicator">
            <span className="status-dot pulsing" />
            {!collapsed && (
              <div className="status-info">
                <span className="status-text">Data pipeline operational</span>
                <span className="status-sub">Refreshed today 08:30 AM</span>
              </div>
            )}
          </div>
          {!collapsed && (
            <div className="demo-badge">
              <Activity size={12} style={{ marginRight: 4 }} />
              Demo Environment
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
