import React, { useEffect } from "react";
import {
  X,
  AlertTriangle,
  MapPin,
  FileSpreadsheet,
  CheckCircle,
  TrendingUp,
  Building,
  User,
  Layers,
  ShieldAlert,
  Activity,
  Copy,
  Compass,
  ShieldCheck
} from "lucide-react";

export default function InvestigationDrawer({
  project,
  onClose,
  onViewOnMap,
  onGenerateReport,
  onMarkForReview
}) {
  // ESC key listener to close drawer smoothly
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const isHighRisk = project.risk >= 80;
  const isMediumRisk = project.risk >= 60 && project.risk < 80;

  // Calculate percentage bar width for visual comparison
  const projCostVal = project.costRaw || 4800000;
  const avgCostVal = project.comparableAvgRaw || 2800000;
  const maxVal = Math.max(projCostVal, avgCostVal) * 1.1;
  const projBarPct = Math.round((projCostVal / maxVal) * 100);
  const avgBarPct = Math.round((avgCostVal / maxVal) * 100);

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside
        className="investigation-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* 1. Header with Close Button */}
        <div className="drawer-header">
          <div className="drawer-title-group">
            <div className="drawer-subtitle-badge">
              <ShieldAlert size={12} style={{ marginRight: 4 }} />
              PROJECT INVESTIGATION
            </div>
            <h3 className="drawer-title">{project.name}</h3>
            <p className="drawer-location">
              <MapPin size={14} className="loc-icon" />
              {project.district}, {project.state}
            </p>
          </div>
          <button
            className="drawer-close-btn"
            onClick={onClose}
            title="Close Panel (Esc)"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body Container */}
        <div className="drawer-body">
          {/* 3. Large Visual Risk Score */}
          <div
            className={`risk-hero-box ${
              isHighRisk ? "risk-high" : isMediumRisk ? "risk-medium" : "risk-low"
            }`}
          >
            <div className="risk-score-container">
              <div className="risk-score-display">
                <span className="risk-score-val mono-num">{project.risk}</span>
                <span className="risk-score-max">/ 100</span>
              </div>
              <span className="risk-score-label">Anomaly Risk Metric</span>
            </div>

            <div className="risk-badge-large">
              <AlertTriangle size={16} style={{ marginRight: 6 }} />
              {project.riskLevel}
            </div>
          </div>

          {/* 4. "WHY WAS THIS PROJECT FLAGGED?" Section */}
          <div className="drawer-section animate-item delay-1">
            <h4 className="drawer-section-heading">WHY WAS THIS PROJECT FLAGGED?</h4>
            <div className="warning-callout-box">
              <AlertTriangle size={18} className="callout-icon" />
              <span className="callout-text">{project.reason}</span>
            </div>
          </div>

          {/* 5. Cost Comparison Visualization */}
          <div className="drawer-section animate-item delay-2">
            <div className="section-title-with-badge">
              <h4 className="drawer-section-heading">COST COMPARISON VISUALIZATION</h4>
              <span className="demo-data-pill">DEMO DATA</span>
            </div>

            <div className="cost-comparison-card">
              {/* Financial Numeric Metrics */}
              <div className="cost-metrics-grid">
                <div className="metric-box primary">
                  <span className="box-label">Project Cost</span>
                  <span className="box-value mono-num">{project.cost}</span>
                </div>

                <div className="metric-box secondary">
                  <span className="box-label">Comparable Average</span>
                  <span className="box-value mono-num">
                    {project.comparableAvg || "₹28,00,000"}
                  </span>
                </div>

                <div className="metric-box diff">
                  <span className="box-label">Difference</span>
                  <span className="box-value mono-num text-danger">
                    {project.diffPercent || "+71%"}
                  </span>
                </div>
              </div>

              {/* Visual Comparative Bar Graph */}
              <div className="visual-comparison-graph">
                <div className="graph-row">
                  <div className="graph-label-row">
                    <span className="graph-label font-semibold">This Project</span>
                    <span className="graph-val mono-num">{project.cost}</span>
                  </div>
                  <div className="graph-bar-track">
                    <div
                      className="graph-bar-fill fill-project"
                      style={{ width: `${projBarPct}%` }}
                    />
                  </div>
                </div>

                <div className="graph-row">
                  <div className="graph-label-row">
                    <span className="graph-label text-muted">Benchmark Average</span>
                    <span className="graph-val mono-num text-muted">
                      {project.comparableAvg || "₹28,00,000"}
                    </span>
                  </div>
                  <div className="graph-bar-track">
                    <div
                      className="graph-bar-fill fill-benchmark"
                      style={{ width: `${avgBarPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="cost-difference-callout">
                <TrendingUp size={15} style={{ marginRight: 6 }} />
                <span>
                  Project cost is <strong>{project.diffPercent || "+71%"}</strong> higher than standard benchmark records for this sector.
                </span>
              </div>
            </div>
          </div>

          {/* 6. PROJECT DETAILS Section */}
          <div className="drawer-section animate-item delay-3">
            <h4 className="drawer-section-heading">PROJECT DETAILS</h4>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">
                  <Layers size={13} /> Category
                </span>
                <span className="detail-value">{project.category || "Community Development"}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">
                  <MapPin size={13} /> District
                </span>
                <span className="detail-value">{project.district || "Mysuru"}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">
                  <Building size={13} /> State
                </span>
                <span className="detail-value">{project.state || "Karnataka"}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">
                  <User size={13} /> MP
                </span>
                <span className="detail-value">{project.mp || "Sample MP"}</span>
              </div>

              <div className="detail-item full-span">
                <span className="detail-label">
                  <Activity size={13} /> Project Status
                </span>
                <span className="detail-value status-demo-tag">
                  <span className="status-dot-sm" /> Demo
                </span>
              </div>
            </div>
          </div>

          {/* 7. INVESTIGATION SIGNALS Section */}
          <div className="drawer-section animate-item delay-4">
            <h4 className="drawer-section-heading">INVESTIGATION SIGNALS</h4>
            <div className="signals-grid-compact">
              <div className="signal-card-compact">
                <div className="signal-left">
                  <TrendingUp size={14} className="sig-icon icon-danger" />
                  <span className="sig-title">Cost Outlier</span>
                </div>
                <span className="sig-badge tag-high">HIGH</span>
              </div>

              <div className="signal-card-compact">
                <div className="signal-left">
                  <Copy size={14} className="sig-icon icon-info" />
                  <span className="sig-title">Similar Project Detected</span>
                </div>
                <span className="sig-badge tag-detected">YES</span>
              </div>

              <div className="signal-card-compact">
                <div className="signal-left">
                  <Compass size={14} className="sig-icon icon-warning" />
                  <span className="sig-title">Geographic Pattern</span>
                </div>
                <span className="sig-badge tag-review">REVIEW</span>
              </div>

              <div className="signal-card-compact">
                <div className="signal-left">
                  <ShieldCheck size={14} className="sig-icon icon-demo" />
                  <span className="sig-title">Data Confidence</span>
                </div>
                <span className="sig-badge tag-demo">DEMO</span>
              </div>
            </div>
          </div>
        </div>

        {/* 8. Action Buttons Footer */}
        <div className="drawer-footer">
          <button className="btn-secondary" onClick={() => onViewOnMap(project)}>
            <MapPin size={15} />
            View on Map
          </button>

          <button className="btn-secondary" onClick={() => onGenerateReport(project)}>
            <FileSpreadsheet size={15} />
            Generate Report
          </button>

          <button className="btn-primary" onClick={() => onMarkForReview(project)}>
            <CheckCircle size={15} />
            Mark for Review
          </button>
        </div>
      </aside>
    </div>
  );
}
