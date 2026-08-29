import React, { useState } from "react";
import {
  FileText,
  Plus,
  Download,
  CheckCircle2,
  Clock,
  Search,
  Filter,
  FileSpreadsheet,
  AlertTriangle,
  X
} from "lucide-react";
import { REPORTS_DATA, PROJECTS_DATA } from "../data/mockData";

export default function ReportsView({ onShowToast }) {
  const [reports, setReports] = useState(REPORTS_DATA);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [selectedProjId, setSelectedProjId] = useState(PROJECTS_DATA[0].id);
  const [reportFormat, setReportFormat] = useState("PDF");

  const handleGenerate = (e) => {
    e.preventDefault();
    const proj = PROJECTS_DATA.find((p) => p.id === selectedProjId) || PROJECTS_DATA[0];

    const newReport = {
      id: `REP-2024-0${reports.length + 90}`,
      project: `${proj.name} (${proj.district})`,
      risk: proj.risk,
      riskLevel: proj.riskLevel,
      location: `${proj.district}, ${proj.state}`,
      generated: "Just now",
      status: "Completed",
      fileSize: reportFormat === "PDF" ? "2.6 MB PDF" : "1.1 MB CSV"
    };

    setReports([newReport, ...reports]);
    setShowGenerateModal(false);
    onShowToast(`Investigation Report created for ${proj.name}`);
  };

  const handleDownload = (rep) => {
    onShowToast(`Downloading ${rep.id} (${rep.fileSize})...`);
  };

  return (
    <div className="view-container">
      {/* View Header */}
      <div className="view-header">
        <div>
          <h1 className="view-title">Investigation Reports</h1>
          <p className="view-subtitle">
            Exportable intelligence summaries and audit documentation for flagged MPLADS projects.
          </p>
        </div>

        <button
          className="btn-primary-large"
          onClick={() => setShowGenerateModal(true)}
        >
          <Plus size={16} style={{ marginRight: 6 }} />
          Generate Investigation Report
        </button>
      </div>

      {/* Reports Table Card */}
      <div className="table-card">
        <div className="table-header-bar">
          <div className="table-title">
            <FileText size={18} />
            <span>Generated Audit Logs ({reports.length})</span>
          </div>

          <span className="demo-data-pill">DEMO ARCHIVE</span>
        </div>

        <div className="reports-table-wrapper">
          <table className="reports-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Project & Subject</th>
                <th>Risk Score</th>
                <th>Location</th>
                <th>Generated Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((rep) => (
                <tr key={rep.id}>
                  <td className="mono-num text-muted">{rep.id}</td>
                  <td className="font-semibold">{rep.project}</td>
                  <td>
                    <span
                      className={`risk-badge-sm ${
                        rep.risk >= 80 ? "high" : rep.risk >= 60 ? "medium" : "low"
                      }`}
                    >
                      {rep.risk}/100 {rep.riskLevel}
                    </span>
                  </td>
                  <td>{rep.location}</td>
                  <td className="text-muted">{rep.generated}</td>
                  <td>
                    <span className="status-chip completed">
                      <CheckCircle2 size={12} style={{ marginRight: 4 }} />
                      {rep.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="download-link-btn"
                      onClick={() => handleDownload(rep)}
                    >
                      <Download size={14} style={{ marginRight: 4 }} />
                      Download ({rep.fileSize.split(" ")[1]})
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Generate Report Modal */}
      {showGenerateModal && (
        <div className="modal-overlay" onClick={() => setShowGenerateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Generate Investigation Report</h3>
              <button
                className="drawer-close-btn"
                onClick={() => setShowGenerateModal(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleGenerate} className="modal-body">
              <div className="form-group">
                <label>Select Target Project</label>
                <select
                  value={selectedProjId}
                  onChange={(e) => setSelectedProjId(e.target.value)}
                >
                  {PROJECTS_DATA.map((p) => (
                    <option key={p.id} value={p.id}>
                      [{p.riskLevel}] {p.name} — {p.district} ({p.cost})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Export Format</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="format"
                      value="PDF"
                      checked={reportFormat === "PDF"}
                      onChange={() => setReportFormat("PDF")}
                    />
                    Comprehensive Audit Dossier (PDF)
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="format"
                      value="CSV"
                      checked={reportFormat === "CSV"}
                      onChange={() => setReportFormat("CSV")}
                    />
                    Raw Anomaly Signal Dataset (CSV)
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowGenerateModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <FileSpreadsheet size={15} style={{ marginRight: 6 }} />
                  Generate Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
