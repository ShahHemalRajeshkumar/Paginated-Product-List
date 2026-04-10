import React from "react";

function ResetButton({ onReset, isMobile }) {
  return (
    <button
      onClick={onReset}
      style={{
        width: isMobile ? "100%" : "auto",
        padding: "12px 24px",
        backgroundColor: "#ff4d4f",
        color: "#fff",
        border: "none",
        borderRadius: "10px",
        fontSize: isMobile ? "14px" : "15px",
        fontWeight: "600",
        cursor: "pointer",
      }}
    >
      Reset
    </button>
  );
}

export default ResetButton;
