import React from "react";
import {
  BookOpen,
  CheckCircle2,
  Calculator,
  Sliders,
  Sparkles,
  GitBranch,
  Shield
} from "lucide-react";

export default function MethodologyView() {
  return (
    <div className="view-container">
      <div className="view-header">
        <div>
          <h1 className="view-title">Detection Methodology & Scoring Logic</h1>
          <p className="view-subtitle">
            Algorithmic specifications for identifying public expenditure outliers, duplicate work sanctions, and risk weighting.
          </p>
        </div>
      </div>

      <div className="methodology-sections">
        {/* Step 1 */}
        <div className="method-step-card">
          <div className="step-num">01</div>
          <div className="step-content">
            <div className="step-header">
              <Calculator size={20} className="step-icon" />
              <h3>Cost Outlier Z-Score Standard Deviation</h3>
            </div>
            <p>
              Each project expenditure is normalized against similar historical works within the same category and state district. Projects deviating beyond +2.0 standard deviations from median baseline rates receive escalated risk flags.
            </p>
            <div className="formula-box mono-num">
              Risk_Cost = min(100, max(0, (Cost_Project - Mean_Category) / StdDev_Category * 25 + 50))
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="method-step-card">
          <div className="step-num">02</div>
          <div className="step-content">
            <div className="step-header">
              <GitBranch size={20} className="step-icon" />
              <h3>Duplicate & Similar Scope Detection</h3>
            </div>
            <p>
              NLP string similarity (Levenshtein distance & TF-IDF vector matching) compares sanctioned work descriptions across adjacent Gram Panchayats to detect duplicate funding for identical assets.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="method-step-card">
          <div className="step-num">03</div>
          <div className="step-content">
            <div className="step-header">
              <Sliders size={20} className="step-icon" />
              <h3>Weighted Composite Risk Index</h3>
            </div>
            <p>
              Individual signal scores are aggregated into a single 0-100 score:
            </p>
            <ul className="weight-list">
              <li><strong>Cost Variance (45%):</strong> Deviation from category average</li>
              <li><strong>Geographic Clustering (25%):</strong> Unusually dense local allocation</li>
              <li><strong>Vendor/Agency Repetition (20%):</strong> Non-competitive allocation patterns</li>
              <li><strong>Textual Similarity (10%):</strong> Overlapping scope descriptors</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
