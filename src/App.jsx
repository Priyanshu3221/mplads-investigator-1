import React, { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import InvestigationDrawer from "./components/InvestigationDrawer";
import Map from "./components/map";
import AnalyticsView from "./components/AnalyticsView";
import ReportsView from "./components/ReportsView";
import DataSourcesView from "./components/DataSourcesView";
import MethodologyView from "./components/MethodologyView";
import Toast from "./components/Toast";
import { PROJECTS_DATA, SUMMARY_STATS, CATEGORY_BREAKDOWN } from "./data/mockData";
import {
  AlertTriangle,
  Search,
  Filter,
  ArrowRight,
  ShieldAlert,
  MapPin,
  TrendingUp,
  FileSpreadsheet,
  CheckCircle2,
  FolderKanban,
  Building,
  Layers,
  ChevronRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown
} from "lucide-react";

export default function App() {
  const [activeView, setActiveView] = useState("overview");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [districtFilter, setDistrictFilter] = useState("All");
  const [stateFilter, setStateFilter] = useState("All");
  const [catalogSearch, setCatalogSearch] = useState("");

  const [sortField, setSortField] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");

  const [toastMsg, setToastMsg] = useState("");

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg("");
    }, 3500);
  };

  // Filter projects for Home Overview
  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    const matchesSearch =
      !searchQuery ||
      proj.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.mp.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRisk =
      riskFilter === "All" ||
      (riskFilter === "High" && proj.risk >= 80) ||
      (riskFilter === "Medium" && proj.risk >= 60 && proj.risk < 80) ||
      (riskFilter === "Low" && proj.risk < 60);

    const matchesCat = categoryFilter === "All" || proj.category === categoryFilter;
    const matchesDist = districtFilter === "All" || proj.district === districtFilter;

    return matchesSearch && matchesRisk && matchesCat && matchesDist;
  });

  // Filter & Sort Projects Catalog Table
  const filteredCatalogProjects = PROJECTS_DATA.filter((proj) => {
    const query = (catalogSearch || searchQuery).toLowerCase();
    const matchesSearch =
      !query ||
      proj.name.toLowerCase().includes(query) ||
      proj.district.toLowerCase().includes(query) ||
      proj.id.toLowerCase().includes(query) ||
      proj.category.toLowerCase().includes(query) ||
      proj.state.toLowerCase().includes(query);

    const matchesState = stateFilter === "All" || proj.state === stateFilter;
    const matchesDistrict = districtFilter === "All" || proj.district === districtFilter;
    const matchesCategory = categoryFilter === "All" || proj.category === categoryFilter;

    const matchesRisk =
      riskFilter === "All" ||
      (riskFilter === "High" && proj.risk >= 80) ||
      (riskFilter === "Medium" && proj.risk >= 60 && proj.risk < 80) ||
      (riskFilter === "Low" && proj.risk < 60);

    return matchesSearch && matchesState && matchesDistrict && matchesCategory && matchesRisk;
  });

  const sortedCatalogProjects = [...filteredCatalogProjects].sort((a, b) => {
    if (!sortField) return 0;
    let valA = a[sortField];
    let valB = b[sortField];
    if (sortField === "cost") {
      valA = a.costRaw || 0;
      valB = b.costRaw || 0;
    }
    if (typeof valA === "string") {
      valA = valA.toLowerCase();
      valB = valB.toLowerCase();
    }
    if (valA < valB) return sortDirection === "asc" ? -1 : 1;
    if (valA > valB) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const renderSortIcon = (field) => {
    if (sortField !== field) {
      return <ArrowUpDown size={13} className="sort-icon-inactive" />;
    }
    return sortDirection === "asc" ? (
      <ArrowUp size={13} className="sort-icon-active" />
    ) : (
      <ArrowDown size={13} className="sort-icon-active" />
    );
  };

  const handleExportReport = () => {
    showToast("Exporting comprehensive investigation report PDF...");
  };

  const handleMarkForReview = (project) => {
    showToast(`Project "${project.name}" marked for high-priority audit review.`);
  };

  const handleGenerateProjectReport = (project) => {
    showToast(`Generating formal audit dossier for ${project.name}...`);
  };

  const handleViewOnMap = (project) => {
    setActiveView("map");
    setSelectedProject(project);
    showToast(`Navigated to Geographic Risk Map for ${project.district}`);
  };

  return (
    <div className="app-shell">
      {/* Toast Notification Container */}
      <Toast message={toastMsg} onClose={() => setToastMsg("")} />

      {/* Left Sidebar */}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Area */}
      <div className={`app-main-layout ${collapsed ? "sidebar-collapsed" : ""}`}>
        {/* Top Header Bar */}
        <TopBar
          activeView={activeView}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onExportReport={handleExportReport}
          setMobileOpen={setMobileOpen}
        />

        {/* Dynamic View Switcher */}
        <main className="content-view">
          {/* 1. OVERVIEW / HOME VIEW */}
          {activeView === "overview" && (
            <div className="overview-container">
              {/* Hero Banner Section */}
              <section className="hero-banner">
                <div className="hero-content">
                  <h1 className="hero-title">
                    Find the projects that deserve a closer look.
                  </h1>
                  <p className="hero-subtitle">
                    AI-assisted analysis of MPLADS expenditure data to identify unusual spending patterns, cost outliers and potentially anomalous projects.
                  </p>
                </div>

                {/* Compact Data Coverage Panel */}
                <div className="coverage-panel">
                  <span className="coverage-title">DATA COVERAGE</span>
                  <div className="coverage-items">
                    <div className="cov-item">
                      <strong className="mono-num">1,245</strong>
                      <span>Projects</span>
                    </div>
                    <div className="cov-divider" />
                    <div className="cov-item">
                      <strong className="mono-num text-danger">87</strong>
                      <span>Flagged</span>
                    </div>
                    <div className="cov-divider" />
                    <div className="cov-item">
                      <strong className="mono-num text-danger">23</strong>
                      <span>High Risk</span>
                    </div>
                    <div className="cov-divider" />
                    <div className="cov-item">
                      <strong className="mono-num">3</strong>
                      <span>States</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* 4 Key Metrics Cards */}
              <section className="metrics-grid">
                <div className="metric-card">
                  <div className="metric-card-top">
                    <span className="metric-label">Total Projects</span>
                    <FolderKanban size={18} className="metric-icon-blue" />
                  </div>
                  <div className="metric-value mono-num">1,245</div>
                  <span className="metric-sub">Karnataka MPLADS Ledgers</span>
                </div>

                <div className="metric-card highlight-flagged">
                  <div className="metric-card-top">
                    <span className="metric-label">Flagged Projects</span>
                    <AlertTriangle size={18} className="metric-icon-warning" />
                  </div>
                  <div className="metric-value mono-num text-warning">87</div>
                  <span className="metric-sub">6.9% Anomaly Rate</span>
                </div>

                <div className="metric-card highlight-highrisk">
                  <div className="metric-card-top">
                    <span className="metric-label">High Risk</span>
                    <ShieldAlert size={18} className="metric-icon-danger" />
                  </div>
                  <div className="metric-value mono-num text-danger">23</div>
                  <span className="metric-sub">Score &ge; 80 / 100</span>
                </div>

                <div className="metric-card">
                  <div className="metric-card-top">
                    <span className="metric-label">States Covered</span>
                    <Building size={18} className="metric-icon-blue" />
                  </div>
                  <div className="metric-value mono-num">3</div>
                  <span className="metric-sub">Karnataka, AP, TN</span>
                </div>
              </section>

              {/* Investigation Area (Two-Column Section) */}
              <section className="investigation-area-grid">
                {/* LEFT: Flagged Projects List */}
                <div className="flagged-projects-column">
                  <div className="section-header-bar">
                    <div>
                      <h2 className="section-title">Flagged Projects</h2>
                      <p className="section-subtitle">
                        Showing projects requiring investigative audit based on Z-score anomaly logic.
                      </p>
                    </div>

                    {/* Filter controls */}
                    <div className="risk-filter-chips">
                      {["All", "High", "Medium", "Low"].map((filter) => (
                        <button
                          key={filter}
                          className={`chip ${riskFilter === filter ? "active" : ""}`}
                          onClick={() => setRiskFilter(filter)}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="project-rows-list">
                    {filteredProjects.slice(0, 6).map((proj) => {
                      const isHigh = proj.risk >= 80;
                      const isMed = proj.risk >= 60 && proj.risk < 80;

                      return (
                        <div
                          key={proj.id}
                          className={`project-row-card ${
                            isHigh ? "border-high" : isMed ? "border-med" : "border-low"
                          }`}
                          onClick={() => setSelectedProject(proj)}
                        >
                          {/* Risk Badge Column */}
                          <div className="proj-risk-col">
                            <div
                              className={`risk-score-pill ${
                                isHigh ? "bg-high" : isMed ? "bg-med" : "bg-low"
                              }`}
                            >
                              <strong className="mono-num">{proj.risk}</strong>
                              <small>{proj.riskLevel}</small>
                            </div>
                          </div>

                          {/* Project Info Column */}
                          <div className="proj-info-col">
                            <div className="proj-title-row">
                              <h3 className="proj-name">{proj.name}</h3>
                              <span className="proj-cost mono-num">{proj.cost}</span>
                            </div>

                            <p className="proj-loc">
                              <MapPin size={13} style={{ marginRight: 3 }} />
                              {proj.district}, {proj.state} &bull;{" "}
                              <span className="proj-cat">{proj.category}</span>
                            </p>

                            <div className="proj-warning-reason">
                              <AlertTriangle size={14} className="reason-icon" />
                              <span>{proj.reason}</span>
                            </div>
                          </div>

                          {/* Investigate Action Column */}
                          <div className="proj-action-col">
                            <button
                              className="investigate-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProject(proj);
                              }}
                            >
                              Investigate <ChevronRight size={14} />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {filteredProjects.length > 6 && (
                      <div className="view-more-bar">
                        <button
                          className="btn-secondary"
                          onClick={() => setActiveView("projects")}
                        >
                          View All {filteredProjects.length} Projects Catalog <ArrowRight size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* RIGHT: Risk Distribution Breakdown */}
                <div className="risk-distribution-column">
                  <div className="section-header-bar">
                    <div>
                      <h2 className="section-title">Risk Distribution</h2>
                      <p className="section-subtitle">Overall anomaly score classification.</p>
                    </div>
                  </div>

                  <div className="risk-dist-card">
                    {/* Donut / Bar Visual */}
                    <div className="dist-donut-visual">
                      <div className="donut-segment high" style={{ flex: 23 }} title="High Risk: 23" />
                      <div className="donut-segment medium" style={{ flex: 41 }} title="Medium Risk: 41" />
                      <div className="donut-segment low" style={{ flex: 23 }} title="Low Risk: 23" />
                    </div>

                    <div className="risk-breakdown-list">
                      <div className="risk-breakdown-item high">
                        <div className="item-left">
                          <span className="indicator-dot high" />
                          <span className="item-label">High Risk</span>
                          <span className="item-sub">(Score 80–100)</span>
                        </div>
                        <strong className="item-val mono-num">23</strong>
                      </div>

                      <div className="risk-breakdown-item medium">
                        <div className="item-left">
                          <span className="indicator-dot medium" />
                          <span className="item-label">Medium Risk</span>
                          <span className="item-sub">(Score 60–79)</span>
                        </div>
                        <strong className="item-val mono-num">41</strong>
                      </div>

                      <div className="risk-breakdown-item low">
                        <div className="item-left">
                          <span className="indicator-dot low" />
                          <span className="item-label">Low Risk</span>
                          <span className="item-sub">(Score &lt; 60)</span>
                        </div>
                        <strong className="item-val mono-num">23</strong>
                      </div>
                    </div>

                    <div className="dist-divider" />

                    <div className="dist-insight-box">
                      <TrendingUp size={16} className="insight-icon" />
                      <p>
                        <strong>Key Insight:</strong> 73.5% of high-risk flags originate from community hall and road paving works in Mysuru and Mandya districts.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Geographic Risk Map Section */}
              <section className="home-map-section">
                <Map projects={PROJECTS_DATA} onSelectProject={setSelectedProject} />
              </section>
            </div>
          )}

          {/* 2. INVESTIGATE VIEW */}
          {activeView === "investigate" && (
            <div className="view-container">
              <div className="view-header">
                <div>
                  <h1 className="view-title">Project Diagnostics</h1>
                  <p className="view-subtitle">
                    Select any project entry below to launch the detailed investigation drawer and inspect cost Z-score metrics.
                  </p>
                </div>
              </div>

              <div className="project-rows-list">
                {filteredProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="project-row-card"
                    onClick={() => setSelectedProject(proj)}
                  >
                    <div className="proj-risk-col">
                      <div className="risk-score-pill bg-high">
                        <strong className="mono-num">{proj.risk}</strong>
                        <small>{proj.riskLevel}</small>
                      </div>
                    </div>
                    <div className="proj-info-col">
                      <h3 className="proj-name">{proj.name}</h3>
                      <p className="proj-loc">
                        {proj.district}, {proj.state} &bull; {proj.category}
                      </p>
                      <div className="proj-warning-reason">
                        <AlertTriangle size={14} className="reason-icon" />
                        <span>{proj.reason}</span>
                      </div>
                    </div>
                    <div className="proj-action-col">
                      <button className="investigate-btn">
                        Investigate <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. PROJECTS CATALOG VIEW */}
          {activeView === "projects" && (
            <div className="view-container">
              <div className="view-header">
                <div>
                  <h1 className="view-title">Projects Catalog</h1>
                  <p className="view-subtitle">Comprehensive catalog of all ingested MPLADS project expenditure records.</p>
                </div>

                <div className="project-count-badge font-semibold text-muted">
                  Showing <span className="text-primary mono-num">{sortedCatalogProjects.length}</span> of {PROJECTS_DATA.length} Projects
                </div>
              </div>

              {/* Usability Toolbar above Project Table */}
              <div className="catalog-toolbar-card">
                <div className="toolbar-row-top">
                  {/* Search Field */}
                  <div className="toolbar-search-box">
                    <Search size={15} className="search-icon" />
                    <input
                      type="text"
                      placeholder="Search projects, districts, or IDs..."
                      value={catalogSearch}
                      onChange={(e) => setCatalogSearch(e.target.value)}
                    />
                    {catalogSearch && (
                      <button className="clear-search-btn" onClick={() => setCatalogSearch("")}>×</button>
                    )}
                  </div>

                  {/* Filter Controls: State, District, Category, Risk Level */}
                  <div className="toolbar-filters-group">
                    <div className="filter-select-item">
                      <label>State:</label>
                      <select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)}>
                        <option value="All">All States</option>
                        <option value="Karnataka">Karnataka</option>
                      </select>
                    </div>

                    <div className="filter-select-item">
                      <label>District:</label>
                      <select value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)}>
                        <option value="All">All Districts</option>
                        <option value="Mysuru">Mysuru</option>
                        <option value="Mandya">Mandya</option>
                        <option value="Hassan">Hassan</option>
                        <option value="Bengaluru Rural">Bengaluru Rural</option>
                      </select>
                    </div>

                    <div className="filter-select-item">
                      <label>Category:</label>
                      <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                        <option value="All">All Categories</option>
                        <option value="Roads">Roads</option>
                        <option value="Education">Education</option>
                        <option value="Community Development">Community Development</option>
                        <option value="Infrastructure">Infrastructure</option>
                      </select>
                    </div>

                    <div className="filter-select-item">
                      <label>Risk Level:</label>
                      <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)}>
                        <option value="All">All Risk Levels</option>
                        <option value="High">High Risk (&ge;80)</option>
                        <option value="Medium">Medium Risk (60-79)</option>
                        <option value="Low">Low Risk (&lt;60)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Quick Risk Filters */}
                <div className="toolbar-row-bottom">
                  <div className="quick-risk-pills">
                    <span className="quick-label">Quick Filter:</span>
                    {["All", "High Risk", "Medium Risk", "Low Risk"].map((label) => {
                      const key = label === "High Risk" ? "High" : label === "Medium Risk" ? "Medium" : label === "Low Risk" ? "Low" : "All";
                      const isActive = riskFilter === key;
                      return (
                        <button
                          key={label}
                          className={`quick-pill ${isActive ? "active" : ""}`}
                          onClick={() => setRiskFilter(key)}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Table List */}
              <div className="table-card">
                <table className="reports-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Project Name</th>
                      <th className="sortable-header" onClick={() => handleSort("category")}>
                        Category {renderSortIcon("category")}
                      </th>
                      <th className="sortable-header" onClick={() => handleSort("district")}>
                        District {renderSortIcon("district")}
                      </th>
                      <th className="sortable-header" onClick={() => handleSort("cost")}>
                        Cost {renderSortIcon("cost")}
                      </th>
                      <th className="sortable-header" onClick={() => handleSort("risk")}>
                        Risk Score {renderSortIcon("risk")}
                      </th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedCatalogProjects.map((p) => (
                      <tr key={p.id} onClick={() => setSelectedProject(p)} style={{ cursor: "pointer" }}>
                        <td className="mono-num text-muted">{p.id}</td>
                        <td className="font-semibold">{p.name}</td>
                        <td>{p.category}</td>
                        <td>{p.district}</td>
                        <td className="mono-num">{p.cost}</td>
                        <td>
                          <span
                            className={`risk-badge-sm ${
                              p.risk >= 80 ? "high" : p.risk >= 60 ? "medium" : "low"
                            }`}
                          >
                            {p.risk}/100 {p.riskLevel}
                          </span>
                        </td>
                        <td>
                          <button
                            className="investigate-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(p);
                            }}
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. MAP VIEW */}
          {activeView === "map" && (
            <div className="view-container full-height-view">
              <Map projects={PROJECTS_DATA} onSelectProject={setSelectedProject} />
            </div>
          )}

          {/* 5. ANALYTICS VIEW */}
          {activeView === "analytics" && <AnalyticsView />}

          {/* 6. REPORTS VIEW */}
          {activeView === "reports" && <ReportsView onShowToast={showToast} />}

          {/* 7. DATA SOURCES VIEW */}
          {activeView === "datasources" && <DataSourcesView />}

          {/* 8. METHODOLOGY VIEW */}
          {activeView === "methodology" && <MethodologyView />}
        </main>
      </div>

      {/* Project Investigation Right Drawer */}
      <InvestigationDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onViewOnMap={handleViewOnMap}
        onGenerateReport={handleGenerateProjectReport}
        onMarkForReview={handleMarkForReview}
      />
    </div>
  );
}