import React from "react";
import {
  Database,
  ShieldCheck,
  Cpu,
  MapPin,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  FileCheck
} from "lucide-react";

export default function DataSourcesView() {
  return (
    <div className="view-container">
      {/* Banner */}
      <div className="disclaimer-banner">
        <AlertCircle size={20} className="banner-icon" />
        <div className="banner-text">
          <strong>Demo Environment Notice:</strong> Production detection results and live expenditure pipelines will connect directly to the backend API. Current figures represent synthetic research benchmarks.
        </div>
      </div>

      <div className="view-header">
        <div>
          <h1 className="view-title">Data Sources & Ingestion Pipeline</h1>
          <p className="view-subtitle">
            Transparency framework details on open government datasets, state expenditure portals, and AI model inputs.
          </p>
        </div>
      </div>

      <div className="data-sources-grid">
        {/* Source 1 */}
        <div className="source-card">
          <div className="source-card-header">
            <div className="source-icon-wrap">
              <Database size={22} />
            </div>
            <div>
              <h3>MPLADS Expenditure Records</h3>
              <span className="source-type-pill">Public Data Portal</span>
            </div>
          </div>
          <p className="source-desc">
            Official Ministry of Statistics and Programme Implementation (MoSPI) published records, constituency release statements, and district sanction ledgers.
          </p>
          <div className="source-metadata">
            <div className="meta-row">
              <span className="meta-key">Coverage:</span>
              <span className="meta-val">Karnataka (Mysuru, Mandya, Hassan, Bengaluru Rural)</span>
            </div>
            <div className="meta-row">
              <span className="meta-key">Total Ingested:</span>
              <span className="meta-val mono-num">1,245 Projects</span>
            </div>
            <div className="meta-row">
              <span className="meta-key">Format:</span>
              <span className="meta-val">Structured JSON / Tabular CSV</span>
            </div>
          </div>
        </div>

        {/* Source 2 */}
        <div className="source-card">
          <div className="source-card-header">
            <div className="source-icon-wrap">
              <Cpu size={22} />
            </div>
            <div>
              <h3>Anomaly Detection Engine</h3>
              <span className="source-type-pill">AI Model v2.4</span>
            </div>
          </div>
          <p className="source-desc">
            AI-assisted identification of unusual cost distributions, non-standard unit price variances, and tender pattern repetitions across executing agencies.
          </p>
          <div className="source-metadata">
            <div className="meta-row">
              <span className="meta-key">Algorithm:</span>
              <span className="meta-val">Z-Score Normalization + Isolation Forest</span>
            </div>
            <div className="meta-row">
              <span className="meta-key">Anomaly Threshold:</span>
              <span className="meta-val mono-num">Score &ge; 60/100</span>
            </div>
            <div className="meta-row">
              <span className="meta-key">Flagged Ratio:</span>
              <span className="meta-val mono-num">87 / 1,245 (6.9%)</span>
            </div>
          </div>
        </div>

        {/* Source 3 */}
        <div className="source-card">
          <div className="source-card-header">
            <div className="source-icon-wrap">
              <MapPin size={22} />
            </div>
            <div>
              <h3>Geographic & Spatial Index</h3>
              <span className="source-type-pill">GIS Coordinate Layer</span>
            </div>
          </div>
          <p className="source-desc">
            Project-level geographic visualization using open map layers to spot spatial clusters, duplicate site sanctions, and proximity-based overlapping grants.
          </p>
          <div className="source-metadata">
            <div className="meta-row">
              <span className="meta-key">Resolution:</span>
              <span className="meta-val">Taluk & Panchayat Geo-Coordinates</span>
            </div>
            <div className="meta-row">
              <span className="meta-key">Tile Provider:</span>
              <span className="meta-val">OpenStreetMap Open GIS Layer</span>
            </div>
            <div className="meta-row">
              <span className="meta-key">Precision:</span>
              <span className="meta-val mono-num">Within 50 meters radius</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
