import React from "react";
import {
  BarChart3,
  PieChart,
  TrendingUp,
  AlertTriangle,
  Layers,
  Building,
  DollarSign,
  Info
} from "lucide-react";
import { CATEGORY_BREAKDOWN, DISTRICT_BREAKDOWN, SUMMARY_STATS } from "../data/mockData";

export default function AnalyticsView() {
  return (
    <div className="view-container">
      {/* Page Header */}
      <div className="view-header">
        <div>
          <h1 className="view-title">Expenditure & Anomaly Analytics</h1>
          <p className="view-subtitle">
            Quantitative analysis of MPLADS fund utilization, risk densities, and cost variances across categories.
          </p>
        </div>

        <div className="analytics-summary-strip">
          <div className="strip-item">
            <span className="strip-label">Total Expenditure</span>
            <span className="strip-value mono-num">{SUMMARY_STATS.totalExpenditure}</span>
          </div>
          <div className="strip-divider" />
          <div className="strip-item">
            <span className="strip-label">Flagged Anomaly Value</span>
            <span className="strip-value mono-num text-danger">{SUMMARY_STATS.anomalousAmount}</span>
          </div>
        </div>
      </div>

      {/* Main Grid Charts Section */}
      <div className="analytics-grid">
        {/* Chart 1: Project Cost Distribution */}
        <div className="analytics-card full-width">
          <div className="card-header">
            <div className="header-title">
              <BarChart3 size={18} className="header-icon" />
              <div>
                <h3>Project Cost Distribution vs Outlier Threshold</h3>
                <p>Comparing baseline historical averages against flagged high-risk project allocations.</p>
              </div>
            </div>
            <span className="demo-data-pill">DEMO DATA</span>
          </div>

          <div className="cost-dist-bars">
            {[
              { label: "< ₹10 Lakhs", normal: 410, flagged: 4, pct: "92%" },
              { label: "₹10L - ₹25 Lakhs", normal: 520, flagged: 22, pct: "75%" },
              { label: "₹25L - ₹40 Lakhs", normal: 210, flagged: 38, pct: "55%" },
              { label: "₹40L - ₹60 Lakhs", normal: 75, flagged: 18, pct: "30%" },
              { label: "> ₹60 Lakhs", normal: 30, flagged: 5, pct: "15%" }
            ].map((item, i) => (
              <div className="dist-row" key={i}>
                <div className="dist-label-col">{item.label}</div>
                <div className="dist-bar-wrapper">
                  <div
                    className="dist-bar-normal"
                    style={{ width: item.pct }}
                    title={`Normal Baseline: ${item.normal} Projects`}
                  >
                    <span className="bar-num">{item.normal}</span>
                  </div>
                  <div
                    className="dist-bar-flagged"
                    style={{ width: `${item.flagged * 1.8}%` }}
                    title={`Flagged Anomaly: ${item.flagged} Projects`}
                  >
                    <span className="bar-num">{item.flagged}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="dist-legend">
            <span className="legend-item">
              <span className="legend-box normal" /> Baseline Expenditures
            </span>
            <span className="legend-item">
              <span className="legend-box flagged" /> Flagged Outliers
            </span>
          </div>
        </div>

        {/* Chart 2: Risk by Category */}
        <div className="analytics-card">
          <div className="card-header">
            <div className="header-title">
              <Layers size={18} className="header-icon" />
              <div>
                <h3>Risk by Category</h3>
                <p>Distribution of flagged projects across sectors.</p>
              </div>
            </div>
          </div>

          <div className="category-risk-list">
            {CATEGORY_BREAKDOWN.map((cat, i) => (
              <div className="cat-risk-item" key={i}>
                <div className="cat-header">
                  <span className="cat-name">{cat.category}</span>
                  <span className="cat-stats-num mono-num">
                    {cat.flagged} Flagged ({cat.highRisk} High Risk)
                  </span>
                </div>

                <div className="progress-bar-track">
                  <div
                    className="progress-bar-fill high-fill"
                    style={{ width: `${(cat.highRisk / cat.flagged) * 100}%` }}
                  />
                  <div
                    className="progress-bar-fill medium-fill"
                    style={{ width: `${((cat.flagged - cat.highRisk) / cat.flagged) * 100}%` }}
                  />
                </div>

                <div className="cat-footer-info">
                  <span>Total Sector Projects: {cat.total}</span>
                  <span className="mono-num">Avg Cost: {cat.avgCost}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Flagged Projects by District */}
        <div className="analytics-card">
          <div className="card-header">
            <div className="header-title">
              <Building size={18} className="header-icon" />
              <div>
                <h3>Flagged Projects by District</h3>
                <p>Geographic risk density breakdown in Karnataka.</p>
              </div>
            </div>
          </div>

          <div className="district-table">
            <div className="dist-table-head">
              <span>District</span>
              <span>Total</span>
              <span>Flagged</span>
              <span>Max Risk</span>
            </div>

            {DISTRICT_BREAKDOWN.map((dist, i) => (
              <div className="dist-table-row" key={i}>
                <span className="dist-name">{dist.district}</span>
                <span className="mono-num">{dist.total}</span>
                <span className="mono-num text-danger">{dist.flagged}</span>
                <span className="dist-risk-badge mono-num">{dist.maxRisk}/100</span>
              </div>
            ))}
          </div>

          <div className="analytics-note-box">
            <Info size={14} style={{ marginRight: 6 }} />
            <span>Mysuru displays the highest risk clustering score due to multiple community building cost outliers.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
