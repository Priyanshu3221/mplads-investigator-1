import React from "react";
import { CheckCircle, X } from "lucide-react";

export default function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="toast-container">
      <div className="toast-card">
        <CheckCircle size={18} className="toast-icon" />
        <span className="toast-message">{message}</span>
        <button className="toast-close-btn" onClick={onClose}>
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
