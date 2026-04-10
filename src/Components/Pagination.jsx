import React from "react";

function Pagination({ currentPage, setCurrentPage, totalItems, itemsPerPage, isMobile }) {
  const indexOfLastItem = currentPage * itemsPerPage;

  const btnStyle = (disabled) => ({
    padding: isMobile ? "8px 16px" : "10px 22px",
    backgroundColor: disabled ? "#c7d2fe" : "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: isMobile ? "13px" : "14px",
    fontWeight: "600",
    cursor: disabled ? "not-allowed" : "pointer",
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: isMobile ? "10px" : "16px",
        marginTop: "24px",
        paddingTop: "16px",
        borderTop: "1px solid #e5e7eb",
        flexWrap: "wrap",
      }}
    >
      <button
        onClick={() => setCurrentPage((prev) => prev - 1)}
        disabled={currentPage === 1}
        style={btnStyle(currentPage === 1)}
      >
        ← Previous
      </button>

      <span style={{ fontSize: isMobile ? "13px" : "15px", fontWeight: "600", color: "#374151" }}>
        Page {currentPage}
      </span>

      <button
        onClick={() => setCurrentPage((prev) => prev + 1)}
        disabled={indexOfLastItem >= totalItems}
        style={btnStyle(indexOfLastItem >= totalItems)}
      >
        Next →
      </button>
    </div>
  );
}

export default Pagination;
