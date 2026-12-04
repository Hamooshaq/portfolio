"use client";
export function ResumePrint() {
  return (
    <button
      type="button"
      className="primary-action print-button"
      onClick={() => window.print()}
    >
      Print / save as PDF ↓
    </button>
  );
}
